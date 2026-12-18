# 知识蒸馏：从离线 SFT 蒸馏到 On-Policy Distillation

用一个能力更强的模型生成一批回答，再拿这些回答去微调一个小模型，这是现在很常见的知识蒸馏做法。我觉得这里有个问题。假如小模型从第一个 token 开始就跟大模型生成得不一样，那接下来它该怎么写，训练数据里还有人教它吗？

这种拿教师生成的回答做监督微调（Supervised Fine-Tuning，SFT）的做法，通常叫离线 SFT 蒸馏。为了弄清楚学生偏离教师的回答以后还能怎么学，我读了三篇关于知识蒸馏（Knowledge Distillation，KD）的论文。

<div class="table-wrap">

| 论文 | 作者与年份 | 方法与主要贡献 |
| --- | --- | --- |
| Distilling the Knowledge in a Neural Network | Hinton 等，2015 | **Hinton KD** 用教师的概率分布做软标签。 |
| On-Policy Distillation of Language Models: Learning from Self-Generated Mistakes | Agarwal 等，2023，ICLR 2024 | **通用知识蒸馏（Generalized Knowledge Distillation，GKD）** 既能用已有的回答训练，也能让教师指导学生自己生成的回答。 |
| MiniLLM: Knowledge Distillation of Large Language Models | Gu 等，2023，ICLR 2024 | **MiniLLM** 用策略梯度把后续表现反馈给前面的选择。 |

</div>

GKD 和 MiniLLM 两篇论文都在 2023 年 6 月首次公开，后来都发表于 ICLR 2024。我先讲 GKD，因为它直接回答了开头的问题。读 MiniLLM 时，我觉得还可以再往前问一步。如果学生选了某个 token 以后，后面就很难跟上老师了，那我们要不要回过头来，调整它一开始选这个 token 的概率？

## Hinton KD 的软标签

2015 年，Geoffrey Hinton、Oriol Vinyals 和 Jeff Dean 在《Distilling the Knowledge in a Neural Network》中介绍了怎样把大模型或多个模型学到的知识传给一个小模型。下文用 Hinton KD 指代论文里用教师预测分布训练学生的经典做法。

论文里有个手写数字识别的例子。有些 2 写得很像 3，有些 2 写得很像 7。假设教师模型对两张图片给出了下面的预测，表里只列出三个类别，数值是为了方便说明。

<div class="table-wrap">

| 图片 | 2 | 3 | 7 |
| --- | ---: | ---: | ---: |
| 第一张 | 0.90 | 0.09 | 0.01 |
| 第二张 | 0.90 | 0.01 | 0.09 |

</div>

如果只保留概率最大的类别，两张图的标签都是 2。甚至连教师有多大把握判断它是 2，两张图都一样。真正能区分这两张图的信息，恰好在剩下的 10% 里。

Hinton KD 直接用教师输出的概率分布作为监督信号，也就是软标签（soft targets）。为了让那些原本很小的概率也能影响训练，教师和学生在做 softmax 时使用相同的温度 $T$。设教师和学生的 logits 分别为 $z^p$ 和 $z^q$，以教师为例，

$$p_i^{(T)}=\frac{\exp(z_i^p/T)}{\sum_j\exp(z_j^p/T)}$$

温度越高，分布越平缓。学生用同样的方法得到 $q^{(T)}$。先省略温度上标，软标签交叉熵可以写成

$$L_{\rm soft}=-\sum_i p_i\log q_i=H(p)+D_{\rm KL}(p\Vert q)$$

教师固定，$H(p)$ 对学生来说是常数，所以优化这个交叉熵等价于最小化从教师分布到学生分布的相对熵（Kullback–Leibler divergence，简称 KL 散度），下文称为正向 KL。对学生的第 $i$ 个 logit 求导，有

$$\frac{\partial L_{\rm soft}}{\partial z_i^q}=\frac{q_i^{(T)}-p_i^{(T)}}{T}$$

假如学生对第一张图给 3 和 7 各分了 5% 的概率，软标签会把 3 的 logit 往上推，把 7 的往下压。换成硬标签 2，这两个 logit 都会被往下压。

原论文还把软标签损失和常温下真实标签的交叉熵加权求和。由于高温下概率差本身也大致按 $1/T$ 缩小，论文给软标签损失乘了 $T^2$，以维持两部分梯度的相对量级。

从训练数据的角度看，我把 Hinton KD 看作离线监督蒸馏的起点。先有一批固定的输入，再由教师告诉学生，面对这些输入应该怎么预测。

到了文本生成，教师还可以直接给出一整段训练数据。Yoon Kim 和 Alexander M. Rush 在 EMNLP 2016 发表的《Sequence-Level Knowledge Distillation》中提出了序列级知识蒸馏（Seq-KD）。他们让教师通过束搜索（beam search）选出一整句译文，再用这句译文训练学生。现在常见的离线 SFT 蒸馏也是这个思路。给教师一批问题，保存它生成的回答，接下来就可以关掉教师，像做普通 SFT 一样训练学生。

设问题为 $x$，教师生成的回答为 $y^\star$，学生模型为 $q_\theta$，损失就是

$$L_{\rm SFT}=-\sum_t\log q_\theta(y_t^\star\mid x,y_{<t}^\star)$$

这里教师生成的回答用在了两个地方。第 $t$ 个 token 是学生要预测的硬标签，它前面的所有 token 又构成了学生做这次预测时看到的上下文。

## 如果学生第一步就走偏了呢？

假设让模型算 $19\times21$。教师写的是「先把 19 写成 20−1」，学生却写了「先把 21 写成 20+1」。两种解法都对。为了方便讨论，把 19 和 21 各看成一个 token。

离线 SFT 在「先把 19 写成」后面教学生预测 20，接下来教它写减号。学生自己生成时，前面已经写了 21，到了同一个位置，它应该写加号。这条教师答案里没有这样的训练样本。

![离线 SFT 沿教师的减法解法训练，OPD 在学生选择的加法解法上获取教师反馈](../../assets/images/knowledge-distillation/teacher-student-prefix.svg)

训练时一直看给定的前缀，推理时却要接着自己生成的内容往下写，这就是暴露偏差（Exposure Bias）。哪怕学生前面没有犯错，只是换了一种解法，也会遇到这个问题。

同策略蒸馏（On-Policy Distillation，OPD）里的 on-policy，指的就是用学生当前的策略生成训练数据。先让当前的学生模型把回答生成一遍，也就是做一次 rollout。然后把问题和学生生成的回答一起交给教师。利用因果注意力，教师一次前向计算就能给出每个前缀下的下一 token 分布。学生写了 21，教师就接着 21 教它往下写。

## GKD 怎么利用学生生成的回答

2023 年，Google DeepMind 的 Rishabh Agarwal 等人在《On-Policy Distillation of Language Models: Learning from Self-Generated Mistakes》中提出了通用知识蒸馏（Generalized Knowledge Distillation，简称 GKD）。

为什么叫 Generalized？回到刚才那道乘法题，训练时可以拿教师拆 19 的解法，也可以让学生自己写一遍。无论拿到哪种解法，接下来都可以选用不同的损失函数，衡量教师和学生在每一步的预测差异。GKD 把这两个选择分开了。

先看回答从哪来。GKD 以概率 $\lambda$ 用学生生成的回答，以概率 $1-\lambda$ 用数据集里的回答。$\lambda=1$ 就是纯 on-policy。

有了回答以后，在每个位置上，教师和学生都看到同一个前缀 $h_t=(x,y_{<t})$。记教师的下一 token 分布为 $p_t=p(\cdot\mid h_t)$，学生的为 $q_t=q_\theta(\cdot\mid h_t)$。GKD 对一条长度为 $T$ 的回答计算各位置散度的平均值。下文的 $T$ 都表示序列长度。

$$L_{\rm GKD}(y)=\frac{1}{T}\sum_{t=1}^T D(p_t,q_t)$$

再看怎么衡量预测差异。GKD 可以用 Hinton KD 里的正向 KL，也可以用反向 KL，论文还实验了广义 Jensen-Shannon 散度。两个方向的 KL 差在用谁的概率给词表里的每个 token 加权。

$$D_{\rm KL}(p_t\Vert q_t)=\sum_v p_t(v)\log\frac{p_t(v)}{q_t(v)}$$

$$D_t=D_{\rm KL}(q_t\Vert p_t)=\sum_v q_t(v)\log\frac{q_t(v)}{p_t(v)}$$

正向 KL 对教师认为很可能、学生却几乎不给概率的 token 惩罚很大。反向 KL 则对学生经常选、教师却认为很不合理的 token 给出很大的惩罚。

下面只看 $\lambda=1$、使用反向 KL 的 GKD。学生生成完回答以后，GKD 就把这条回答当成固定数据，逐位置对 $D_t$ 求梯度。比如学生选了 21，后面加减号的概率分布差得很远，GKD 会直接教它在这个前缀下怎么选加减号。

那这次加减号没学好，会不会影响前面选 21 的概率？模型各位置共享参数，更新以后这个概率当然可能变。但 GKD 没有根据后面学得好不好，专门给前面选 21 这个动作算一笔梯度。要看清这笔梯度从哪来，可以从 MiniLLM 的目标开始推。

## MiniLLM 优化的是整条序列的反向 KL

同年，Yuxian Gu 等人在《MiniLLM: Knowledge Distillation of Large Language Models》中提出了 MiniLLM。作者关心的是，小模型的容量有限，当教师对同一个问题有很多种合理的回答时，要求学生给每种回答都分配足够的概率，会不会反而让它给一些不合理的回答也分配了过多概率？

他们选择了反向 KL，让学生重点关注自己经常生成、教师却认为不合理的回答。这里比较的是整条回答的概率。学生第一步选了哪个数，会影响后面整段解法出现的概率，这就给了我们用策略梯度调整第一步选择的依据。

先固定问题 $x$，把它从公式里省掉。MiniLLM 想让学生生成整条回答的概率分布接近教师，优化目标是

$$\mathcal L(\theta)=D_{\rm KL}(q_\theta(y)\Vert p(y))$$

### 序列的 KL 怎么拆到每个 token 上

自回归模型生成整条回答的概率是各步条件概率的乘积。取对数以后，乘积就变成了求和。

$$\mathcal L=\mathbb E_{y\sim q_\theta}\left[\log\frac{q_\theta(y)}{p(y)}\right]$$

$$=\mathbb E_{y\sim q_\theta}\left[\sum_t\log\frac{q_t(y_t)}{p_t(y_t)}\right]$$

这里每一步只用到了实际采样出来的那个 token。现在停在第 $t$ 步，前缀已经确定，下一个 token 还没采样。把它所有可能的取值按学生的概率加权，就得到

$$\mathbb E_{y_t\sim q_t}\left[\log\frac{q_t(y_t)}{p_t(y_t)}\right]=D_t$$

再对学生可能生成的前缀取期望，就有

$$\boxed{\mathcal L=\mathbb E_{y\sim q_\theta}\left[\sum_t D_t\right]}$$

这是 KL 的链式法则，等式没有用到近似。对于变长回答，把结束符也当作一次预测，求和到生成结束为止。这里算的是总和，除以每条回答各自的长度会改变不同长度回答的权重。

推到这里，似乎让学生 rollout，再把每一步的反向 KL 加起来做反向传播就够了。问题在于，**期望符号里的 $D_t$ 和期望符号下的 $q_\theta$ 都依赖学生参数**。

### 对期望求导，会多出一项

记 $F_\theta(y)=\sum_t D_t$。把期望展开成对所有回答的求和，再用乘积法则，

$$\mathcal L=\sum_y q_\theta(y)F_\theta(y)$$

$$\nabla\mathcal L=\sum_y q_\theta(y)\nabla F_\theta(y)+\sum_y F_\theta(y)\nabla q_\theta(y)$$

第一项就是固定住回答，求每个位置的 KL 梯度再加起来。第二项描述学生参数变化以后，各条回答被采到的概率怎么变。

利用 $\nabla q=q\nabla\log q$，再把序列的对数概率展开。记 $g_t=\nabla_\theta\log q_t(y_t)$，第二项就成了

$$\mathbb E_{q_\theta}\left[\sum_t g_t\sum_k D_k\right]$$

这里有个容易忽略的细节。学生选第 $t$ 个 token 时，连**当前位置**的 $D_t$ 都已经确定了。只要前缀给定，两个模型在整个词表上的分布就都知道了，根本不用等学生选出一个 token 才能算 KL。

因此对于 $k\le t$，给定 $h_t$ 后，$D_k$ 可以提到关于 $y_t$ 的期望外面。而

$$\mathbb E[g_t\mid h_t]=\sum_v q_t(v)\nabla\log q_t(v)=\nabla\sum_v q_t(v)=0$$

所以这些项的期望全部为零。只剩下选完 $y_t$ 以后才会受到它影响的那些位置。最终得到

$$\boxed{\nabla\mathcal L=\mathbb E\left[\sum_t\nabla D_t\right]+\mathbb E\left[\sum_t g_t\sum_{k>t}D_k\right]}$$

第一项回答的是，到了这个位置，学生该怎么预测下一个 token？第二项是策略梯度，回答的是，选了这个 token 以后，学生在后面那些位置上跟教师差得有多远？

在同样按序列求和的口径下，前面讨论的 GKD 更新对应第一项。MiniLLM 还会通过第二项，把后续的差异反馈给当前的选择。

### 第一步的 KL 已经是 0，还需要更新吗？

回到 19 和 21 的例子。把中间固定的文字省掉，只留两次选择。第一次选拆哪个数，第二次选加减号。假设概率如下，第二步的概率按「减号、加号」排列。

<div class="table-wrap">

| 预测位置 | 教师 | 学生 | 反向 KL |
| --- | --- | --- | ---: |
| 选 19 还是 21 | (0.5, 0.5) | (0.5, 0.5) | 0 |
| 选了 19，预测符号 | (0.9, 0.1) | (0.9, 0.1) | 0 |
| 选了 21，预测符号 | (0.1, 0.9) | (0.5, 0.5) | 0.5108 |

</div>

最后一行的 KL 是 $0.5\log 5+0.5\log(5/9)\approx0.5108$。学生有一半概率走到这里，所以整条序列的 KL 约为 0.2554。

现在只动第一步选 21 的 logit $a$，把另一项 logit 固定为 0，第二步的分布也固定。记 $s=\sigma(a)$ 为选 21 的概率，整条序列的损失可以直接写出来。

$$\mathcal L=s\log(2s)+(1-s)\log(2(1-s))+0.5108s$$

当 $a=0$ 时，$s=0.5$，前两项合起来就是第一步的 KL，导数为 0。最后一项的导数却是

$$0.5108\frac{ds}{da}=0.5108\times0.5\times0.5=0.1277$$

做一次梯度下降，学生选 21 的概率就会降低。教师明明觉得两种解法一样好，为什么学生还要少选一种？因为按学生目前的能力，选了 19，它知道下面该怎么写，选了 21，它连加减号都还拿不准。少走第二条路，也能降低整条序列的 KL。

这就是两项梯度的区别。第一项会教学生选了 21 以后写加号，第二项还会让它暂时少选 21。等到加号也学会了，两条路后续的 KL 都是 0，这个偏好也就没有了。

### MiniLLM 实际怎么算这两项

上面为了和 GKD 对照，把未来的代价写成了每一步的完整 KL。MiniLLM 论文从策略梯度出发，把每一步的奖励定义为

$$r_t=\log p_t(y_t)-\log q_t(y_t)$$

学生采到一个自己给的概率比教师高很多的 token，就会拿到一个负奖励。给定前缀，$r_t$ 的期望恰好是 $-D_t$。所以对任意 $k>t$，到了第 $k$ 步，前面的 $g_t$ 已经确定，条件期望给出 $\mathbb E[g_t D_k]=-\mathbb E[g_t r_k]$。

这样就能把刚才的梯度换成论文里 Single-Step Decomposition 的形式。按最小化损失的方向写，就是

$$\nabla\mathcal L=\mathbb E\left[\sum_t\nabla D_t-\sum_t g_t\sum_{k>t}r_k\right]$$

当前这一步可以直接遍历词表算 KL，减少只采一个 token 带来的方差。未来的回报则沿着已经采出来的回答累加，作为策略梯度的权重。一次采样得到的负奖励和完整 KL 可以差很多，两种写法在期望下相等。

实际训练时，MiniLLM 还做了两处调整。Teacher-Mixed Sampling 在采样时混入教师分布，配合重要性权重，缓解学生反复生成某些高奖励片段的问题。Length Normalization 则用剩余步数对未来的累计奖励做平均，减小长短回答带来的回报尺度差异。前面推导的严格等式针对原始的序列 KL，长度归一化是训练时额外做的处理。

## 离线 SFT 蒸馏和 OPD 怎么选

<div class="table-wrap">

| 方法 | 谁提供训练前缀 | 教师提供什么监督 | 如何利用后续的差异 |
| --- | --- | --- | --- |
| 离线 SFT 蒸馏 | 教师 | 生成的 token | 逐位置拟合硬标签 |
| GKD（纯 OPD、反向 KL） | 当前学生 | 每个位置的分布 | 在后续位置直接优化 KL |
| MiniLLM | 学生，训练时混入教师采样 | 每个位置的分布和据此计算的奖励 | 还用未来回报更新当前动作的概率 |

</div>

我觉得 OPD 是更合理的蒸馏方式。最重要的一点是，学生以后怎么生成，训练时就让它怎么生成。它选了 21，就教它怎么把 21 拆下去。其次，教师把整个分布给了学生。即使最后只写了一种解法，学生也有机会知道，原来另一个数也可以拆。

代价是训练成本更高。离线 SFT 可以提前把教师的回答生成好，同一批数据反复用，训练时只需要跑学生。做 OPD，学生更新了，接下来会生成什么也跟着变。训练过程中得不断让学生自回归生成新的回答，再让教师对这些回答做前向计算。要算完整的 token 级 KL，还得在每个位置处理整个词表上的概率。离线时存一份答案就能反复用，到了这里，连下一批要请教师批改的答案都得等学生现写。

## 参考资料

1. Geoffrey Hinton、Oriol Vinyals、Jeff Dean（2015）。[Distilling the Knowledge in a Neural Network](https://arxiv.org/pdf/1503.02531#page=2)，arXiv:1503.02531。第 2 节介绍软标签与温度。
2. Yoon Kim、Alexander M. Rush（2016）。[Sequence-Level Knowledge Distillation](https://aclanthology.org/D16-1139/)，EMNLP 2016。[Seq-KD 的训练目标](https://arxiv.org/pdf/1606.07947#page=4)。
3. Rishabh Agarwal、Nino Vieillard、Yongchao Zhou、Piotr Stanczyk、Sabela Ramos、Matthieu Geist、Olivier Bachem（2023）。[On-Policy Distillation of Language Models: Learning from Self-Generated Mistakes](https://arxiv.org/pdf/2306.13649#page=4)，ICLR 2024。GKD 的采样方式、散度选择与梯度处理。
4. Yuxian Gu、Li Dong、Furu Wei、Minlie Huang（2023）。[MiniLLM: Knowledge Distillation of Large Language Models](https://openreview.net/pdf?id=5h0qf7IBZZ)，ICLR 2024。arXiv 修订版题为 [MiniLLM: On-Policy Distillation of Large Language Models](https://arxiv.org/pdf/2306.08543#page=3)。第 2.2 节及附录 A.2 介绍序列反向 KL、策略梯度与单步分解。
