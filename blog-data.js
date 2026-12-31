window.BLOG_POSTS = [
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-12-16",
    "title": "Agentic RL 的数据合成：模拟环境、用户模拟器与自进化的局限",
    "excerpt": "在我看来，Agent 几乎已经成了大模型最主要的应用场景。要提升模型在这些场景下的表现，基于 Agentic RL 的后训练是目前最主要的手段之一。大家都在做 Agentic RL，我觉得这里面最重要也最难的问题是，训练数据怎么来？",
    "slug": "2026-12-16-agentic-rl-data-synthesis",
    "path": "blogs/papers/2026-12-16-agentic-rl-data-synthesis.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-11-18",
    "title": "语音 Agent 新进展：从串行语音链路到全双工与异步思考",
    "excerpt": "语音助手接到一句话以后，要判断用户说完了没有，把声音转成文字，推理或查询工具，再把答案合成为语音。这条链路已经能完成很多任务。但真实交谈还包含句中停顿、附和、抢话、临时改口，以及一边等待结果一边继续聊。要处理这些情况，系统需要持续理解会话正",
    "slug": "2026-11-18-realtime-voice-agent-trends",
    "path": "blogs/papers/2026-11-18-realtime-voice-agent-trends.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-10-23",
    "title": "经典论文解读（二十二）｜强化学习与对齐：Group Sequence Policy Optimization",
    "excerpt": "旧策略生成一条回答，更新几次参数后，再让当前策略给同一条回答计算概率。这是 PPO、GRPO 复用采样数据的常见做法。对 MoE 模型，即使输入 token 和前缀完全相同，更新后的路由也可能选中不同专家，逐 token 概率比随之剧烈波动",
    "slug": "2026-10-23-gspo-paper-notes",
    "path": "blogs/papers/2026-10-23-gspo-paper-notes.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-10-22",
    "title": "经典论文解读（二十一）｜强化学习与对齐：DAPO: An Open-Source LLM Reinforcement Learning System at Scale",
    "excerpt": "上一篇 DeepSeekMath 介绍了 GRPO：同一道题生成多条回答，根据组内奖励计算相对优势，再更新策略。把这套方法用于长思维链训练，会遇到一个实际问题：即使优势公式没有写错，模型也可能很快失去探索能力，或者不断生成更长、质量却没有提",
    "slug": "2026-10-22-dapo-paper-notes",
    "path": "blogs/papers/2026-10-22-dapo-paper-notes.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-10-21",
    "title": "经典论文解读（二十）｜强化学习与对齐：DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models",
    "excerpt": "PPO 篇解释了语言模型怎样通过奖励、Critic 和优势估计学习，DPO 篇则直接用已有偏好对更新策略。现在考虑另一条路线：如果仍然希望模型在线生成解题过程、根据评分继续探索，能不能省去与策略同步训练的 Critic？",
    "slug": "2026-10-21-deepseekmath-paper-notes",
    "path": "blogs/papers/2026-10-21-deepseekmath-paper-notes.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-10-20",
    "title": "经典论文解读（十九）｜强化学习与对齐：Direct Preference Optimization: Your Language Model is Secretly a Reward Model",
    "excerpt": "上一篇把 PPO 式 RLHF 拆成了生成回答、奖励打分、估计优势和更新策略。现在换一个问题：我们手里已经有“同一个问题下，回答 A 比回答 B 好”的数据，能不能直接拿它训练语言模型，省掉中间的奖励模型与强化学习循环？",
    "slug": "2026-10-20-dpo-paper-notes",
    "path": "blogs/papers/2026-10-20-dpo-paper-notes.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-10-20",
    "title": "经典论文解读（十八）｜强化学习与对齐：Proximal Policy Optimization Algorithms",
    "excerpt": "读 InstructGPT 时，很容易把最后一步理解成：奖励模型给回答打分，PPO 让语言模型多生成高分回答。但这个说法跳过了最关键的一段：一个完整回答只有一个质量分数，怎样用它更新生成过程中成百上千次 token 选择？更新以后，为什么模",
    "slug": "2026-10-20-ppo-paper-notes",
    "path": "blogs/papers/2026-10-20-ppo-paper-notes.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-09-30",
    "title": "经典论文解读（十七）｜Agent 与工具调用：Toolformer: Language Models Can Teach Themselves to Use Tools",
    "excerpt": "工具调用需要训练数据。Toolformer 用少量示例合成调用，以后续文本预测损失筛选有效样例，再把工具调用与结果统一写入文本序列，通过 next-token prediction 学习工具使用。",
    "slug": "2026-09-30-toolformer-paper-notes",
    "path": "blogs/papers/2026-09-30-toolformer-paper-notes.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-09-30",
    "title": "经典论文解读（十六）｜Agent 与工具调用：Reflexion: Language Agents with Verbal Reinforcement Learning",
    "excerpt": "一个 ReAct agent 可以边想边做，根据工具结果调整下一步。但它仍然可能走上一条不太好的 trace：选错搜索对象，误解任务要求，或者在早期做出错误判断，随后沿着这个判断继续行动，最终失败。",
    "slug": "2026-09-30-reflexion-paper-notes",
    "path": "blogs/papers/2026-09-30-reflexion-paper-notes.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-09-29",
    "title": "经典论文解读（十五）｜Agent 与工具调用：ReAct: Synergizing Reasoning and Acting in Language Models",
    "excerpt": "今天的 agent 项目通常有一个核心部件：agent loop。模型读取当前上下文，决定下一步调用什么工具；程序执行工具，把结果写回上下文；模型根据结果继续推理、继续行动，直到完成任务。",
    "slug": "2026-09-29-react-paper-notes",
    "path": "blogs/papers/2026-09-29-react-paper-notes.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-09-14",
    "title": "经典论文解读（十三）｜推理增强：Least-to-Most Prompting Enables Complex Reasoning in Large Language Models",
    "excerpt": "如果 prompt 里的示例只演示了两三步推理，模型能不能据此解决一个需要十几步的问题？",
    "slug": "2026-09-14-least-to-most-prompting-paper-notes",
    "path": "blogs/papers/2026-09-14-least-to-most-prompting-paper-notes.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-09-14",
    "title": "经典论文解读（十四）｜推理增强：Tree of Thoughts: Deliberate Problem Solving with Large Language Models",
    "excerpt": "给定四个数字 4、9、10、13，每个数字只能用一次，怎样通过加减乘除得到 24？",
    "slug": "2026-09-14-tree-of-thoughts-paper-notes",
    "path": "blogs/papers/2026-09-14-tree-of-thoughts-paper-notes.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-09-10",
    "title": "经典论文解读（十二）｜推理增强：Self-Consistency Improves Chain of Thought Reasoning in Language Models",
    "excerpt": "同一个模型，同一组 Chain-of-Thought 示例，只改变生成答案的方式，GSM8K 准确率可以从 56.5% 提高到 74.4%。",
    "slug": "2026-09-10-self-consistency-paper-notes",
    "path": "blogs/papers/2026-09-10-self-consistency-paper-notes.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-09-09",
    "title": "经典论文解读（十一）｜推理增强：Chain-of-Thought Prompting Elicits Reasoning in Large Language Models",
    "excerpt": "同一道数学应用题，同一个语言模型，只改一下 few-shot 示例的答案格式，准确率会发生多大变化？",
    "slug": "2026-09-09-cot-paper-notes",
    "path": "blogs/papers/2026-09-09-cot-paper-notes.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-08-31",
    "title": "知识蒸馏：从离线 SFT 蒸馏到 On-Policy Distillation",
    "excerpt": "用一个能力更强的模型生成一批回答，再拿这些回答去微调一个小模型，这是现在很常见的知识蒸馏做法。我觉得这里有个问题。假如小模型从第一个 token 开始就跟大模型生成得不一样，那接下来它该怎么写，训练数据里还有人教它吗？",
    "slug": "2026-08-31-knowledge-distillation",
    "path": "blogs/papers/2026-08-31-knowledge-distillation.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-08-21",
    "title": "经典论文解读（九）｜对齐与微调：LoRA: Low-Rank Adaptation of Large Language Models",
    "excerpt": "GPT-3（175B）让人看到了微调的潜力。把 GPT-3微调到某个下游任务，最直接的做法是更新它的全部参数。但这样做的前提，是你要有办法训练一个 175B 参数的模型。",
    "slug": "2026-08-21-lora-paper-notes",
    "path": "blogs/papers/2026-08-21-lora-paper-notes.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-08-21",
    "title": "经典论文解读（十）｜对齐与微调：QLoRA: Efficient Finetuning of Quantized LLMs",
    "excerpt": "上一篇《LoRA》介绍了微调的显存开销：LoRA 把 GPT-3（175B）的微调显存从约 1.2TB 降到 350GB，checkpoint 从 350GB 降到 35MB。可这 350GB 里，LoRA 适配器只占很小一部分，绝大部分仍",
    "slug": "2026-08-21-qlora-paper-notes",
    "path": "blogs/papers/2026-08-21-qlora-paper-notes.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-08-03",
    "title": "经典论文解读（八）｜对齐与微调：Training Language Models to Follow Instructions with Human Feedback",
    "excerpt": "大规模预训练让语言模型拥有了越来越强的生成、问答和推理能力，但能力更强，不等于更愿意按照用户的意图行动。",
    "slug": "2026-08-03-instructgpt-paper-notes",
    "path": "blogs/papers/2026-08-03-instructgpt-paper-notes.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-08-02",
    "title": "经典论文解读（七）｜对齐与微调：Finetuned Language Models Are Zero-Shot Learners",
    "excerpt": "GPT-3 展示了一种令人兴奋的使用方式：不再为每个下游任务训练专用模型，而是把任务写进 prompt，让语言模型通过 zero-shot 或 few-shot 的方式直接回答。",
    "slug": "2026-08-02-flan-paper-notes",
    "path": "blogs/papers/2026-08-02-flan-paper-notes.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-08-02",
    "title": "经典论文解读（六）｜对齐与微调：Exploring the Limits of Transfer Learning with a Unified Text-to-Text Transformer",
    "excerpt": "2018 到 2019 年，基于大规模预训练 Transformer 的路线已经迅速成形。",
    "slug": "2026-08-02-t5-paper-notes",
    "path": "blogs/papers/2026-08-02-t5-paper-notes.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-06-23",
    "title": "经典论文解读（五）｜Scaling 与涌现：Emergent Abilities of Large Language Models",
    "excerpt": "2022 年，Jason Wei 等发表了 《Emergent Abilities of Large Language Models》。",
    "slug": "2026-06-23-emergent-abilities-paper-notes",
    "path": "blogs/papers/2026-06-23-emergent-abilities-paper-notes.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-06-14",
    "title": "经典论文解读（三）｜Scaling 与涌现：Scaling Laws for Neural Language Models",
    "excerpt": "2020 年，Kaplan、McCandlish、Brown、Radford、Amodei 等人发表了 《Scaling Laws for Neural Language Models》。如果说 GPT-2 证明了“语言模型可以 zero-",
    "slug": "2026-06-14-scaling-laws-paper-notes",
    "path": "blogs/papers/2026-06-14-scaling-laws-paper-notes.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-06-14",
    "title": "经典论文解读（二）｜LLM 基础架构：Language Models are Unsupervised Multitask Learners",
    "excerpt": "2019 年，Radford 等人在论文 《Language Models are Unsupervised Multitask Learners》 中发布了 GPT-2。今天回头看，除了模型规模，这篇论文还把一个后来影响大模型发展的判断讲",
    "slug": "2026-06-14-gpt2-paper-notes",
    "path": "blogs/papers/2026-06-14-gpt2-paper-notes.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-06-14",
    "title": "经典论文解读（四）｜Scaling 与涌现：Training Compute-Optimal Large Language Models",
    "excerpt": "2022 年，DeepMind 发表了 《Training Compute-Optimal Large Language Models》。这篇论文通常被称为 Chinchilla 论文，因为它训练了一个 70B 参数的模型 Chinchil",
    "slug": "2026-06-14-chinchilla-paper-notes",
    "path": "blogs/papers/2026-06-14-chinchilla-paper-notes.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-05-20",
    "title": "经典论文解读（一）｜LLM 基础架构：Attention Is All You Need",
    "excerpt": "2017 年，Vaswani 等人在论文 《Attention Is All You Need》 中提出 Transformer。它后来成为 BERT、GPT、T5 等大模型的基础架构之一。",
    "slug": "2026-05-20-transformer-paper-notes",
    "path": "blogs/papers/2026-05-20-transformer-paper-notes.md"
  },
  {
    "category": "papers",
    "categoryName": "论文解读",
    "date": "2026-02-22",
    "title": "Agentic RL 论文阅读：Search-R1 如何把搜索接进强化学习",
    "excerpt": "阅读日期：2026-02-22。论文依据 arXiv v3；文末的后续框架进展为整理文章时补充。",
    "slug": "2026-02-22-search-r1-paper-notes",
    "path": "blogs/papers/2026-02-22-search-r1-paper-notes.md"
  },
  {
    "category": "projects",
    "categoryName": "项目分享",
    "date": "2026-08-14",
    "title": "DeepSeek Harness 解读：Harness 的真正分歧，是“什么能被改”",
    "excerpt": "harness 项目越来越多，功能清单却越长越像：多模型支持、工具调用、上下文压缩、权限审批、技能系统……把几个主流项目的 README 摆在一起，很难看出本质差别。",
    "slug": "2026-08-14-deepseek-harness-notes",
    "path": "blogs/projects/2026-08-14-deepseek-harness-notes.md"
  },
  {
    "category": "projects",
    "categoryName": "项目分享",
    "date": "2026-07-29",
    "title": "AI 写得太快了：从 AI coding 最危险的时刻，往往是它写得太顺了。",
    "excerpt": "你说“给博客加一个文章收藏功能”，agent 立刻开始搜索文件、设计数据结构、修改页面。几分钟后，它告诉你功能已经完成。然后你才发现：收藏是只保存在当前浏览器，还是要跨设备同步？无痕模式怎么办？收藏列表放在哪里？搜索结果能否只看收藏？文章重",
    "slug": "2026-07-29-think-before-ai-coding",
    "path": "blogs/projects/2026-07-29-think-before-ai-coding.md"
  },
  {
    "category": "projects",
    "categoryName": "项目分享",
    "date": "2026-06-20",
    "title": "Hermes Agent 自进化机制解读：它到底在“自己改写”什么",
    "excerpt": "很多个人 agent 已经不再只是本地命令行工具。它们可以部署在云端，可以从 CLI、Web、Telegram、Slack、Discord、WhatsApp 等入口接收任务，也可以在 VPS、容器或远程机器上长期运行。入口变多以后，一个更难",
    "slug": "2026-06-20-hermes-agent-self-evolution",
    "path": "blogs/projects/2026-06-20-hermes-agent-self-evolution.md"
  },
  {
    "category": "projects",
    "categoryName": "项目分享",
    "date": "2026-06-17",
    "title": "Aegra 项目解读：自托管 LangSmith Deployments 替代品是怎么实现的",
    "excerpt": "Aegra 是一个开源、自托管的 Agent Protocol server。它解决的问题是：已有 LangGraph agent，怎样用与 LangSmith Deployments 类似的 API，将它部署到自己的基础设施上运行。",
    "slug": "2026-06-17-aegra-notes",
    "path": "blogs/projects/2026-06-17-aegra-notes.md"
  },
  {
    "category": "projects",
    "categoryName": "项目分享",
    "date": "2026-06-07",
    "title": "nanobot 源码解读：Dream 记忆引擎与自治 Agent 的设计",
    "excerpt": "nanobot 是一个 Python 实现的轻量级个人 AI 助手框架。我关注它怎样维护长期记忆、给 Agent 提供运行状态，以及在上下文压缩后继续追踪目标。",
    "slug": "2026-06-07-nanobot-notes",
    "path": "blogs/projects/2026-06-07-nanobot-notes.md"
  },
  {
    "category": "projects",
    "categoryName": "项目分享",
    "date": "2026-05-30",
    "title": "OpenClaw 项目解读",
    "excerpt": "OpenClaw 将 WhatsApp、Telegram、Discord、Slack、QQ、飞书等消息入口接到一个本地优先的个人 Agent 系统中：Gateway 常驻本机，负责路由、鉴权、审批、插件加载和状态管理；Agent 负责推理与",
    "slug": "2026-05-30-openclaw-notes",
    "path": "blogs/projects/2026-05-30-openclaw-notes.md"
  },
  {
    "category": "projects",
    "categoryName": "项目分享",
    "date": "2026-04-30",
    "title": "从本地 Agent 到智能服务：LangChain Agent Protocol",
    "excerpt": "本地写一个 Agent，通常从一次函数调用开始：传入问题，让模型检索资料、调用工具，最后返回答案。但要让网页或其他应用调用它，事情就多了起来：多轮任务的状态放在哪里？执行时间太长怎么办？用户刷新页面后，怎样知道任务是否还在运行？",
    "slug": "2026-04-30-langchain-agent-protocol",
    "path": "blogs/projects/2026-04-30-langchain-agent-protocol.md"
  },
  {
    "category": "projects",
    "categoryName": "项目分享",
    "date": "2026-01-17",
    "title": "OpenCode 项目解读",
    "excerpt": "OpenCode 是一个开源 AI 编程助手，TUI、Web、Desktop 和 SDK 共用后端服务。源码中，项目上下文、会话状态、工具执行和权限控制共同组成了它的运行时。",
    "slug": "2026-01-17-opencode-notes",
    "path": "blogs/projects/2026-01-17-opencode-notes.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2026-12-31",
    "title": "模型的递归自我改进（RSI），到底难在哪？",
    "excerpt": "我觉得模型的递归自我改进（Recursive Self-Improvement，RSI）本质上并不复杂。简单来说，就是第 n 代模型直接参与甚至主导第 n + 1 代模型的研发。",
    "slug": "2026-12-31-model-recursive-self-improvement",
    "path": "blogs/tech/2026-12-31-model-recursive-self-improvement.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2026-12-09",
    "title": "Agent 任务评测：从业务验收到持续优化",
    "excerpt": "我一直觉得，评估是 Agent 研发全流程中最重要的部分。选哪个模型、怎样组织上下文、给工具增加什么能力、下一轮训练该用什么数据，这些决策都需要评估提供依据。评估定义了优化目标，也决定团队能够发现和解决哪些问题，进而影响一个 Agent 最",
    "slug": "2026-12-09-agent-task-evaluation",
    "path": "blogs/tech/2026-12-09-agent-task-evaluation.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2026-11-27",
    "title": "大模型分布式推理与多卡部署：并行策略、跨卡通信与阶段分离",
    "excerpt": "把一个模型部署到多张 GPU 上，通常有三个直接原因：希望请求更快得到结果；模型权重与请求状态超过了单卡容量；集群里有的卡排队、有的卡空闲，需要重新组织请求与资源。三个原因分别对应执行时延、可容纳规模和集群资源利用率。它们可以同时存在，但解",
    "slug": "2026-11-27-distributed-inference-multi-gpu",
    "path": "blogs/tech/2026-11-27-distributed-inference-multi-gpu.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2026-11-26",
    "title": "大模型推理量化：数值表示、量化误差与 GPU 执行",
    "excerpt": "量化用较少的二进制位近似表示模型中的数值。对相同形状的矩阵乘法，主乘加次数保持相同；如果硬件提供适用的低精度矩阵指令，更高的指令吞吐可以缩短计算时间。权重位宽降低后，模型占用的显存更少，读取同一份参数需要搬运的字节也更少。这三方面收益分别影",
    "slug": "2026-11-26-llm-inference-quantization",
    "path": "blogs/tech/2026-11-26-llm-inference-quantization.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2026-11-10",
    "title": "大模型推理批处理调度：请求形状、批处理机制、调度策略和优化目标",
    "excerpt": "同一套推理引擎，离线压测时 GPU 利用率很高，接入在线业务后却可能出现首 token 等待过久、流式输出停顿，或者短请求迟迟完成不了。排查这些问题时，很容易直接调整 Batch Size、打开 Chunked Prefill，再比较吞吐有",
    "slug": "2026-11-10-llm-batching-scheduling",
    "path": "blogs/tech/2026-11-10-llm-batching-scheduling.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2026-11-06",
    "title": "KV Cache 优化技术体系：从分页管理到跨节点复用",
    "excerpt": "一个请求已经计算过的历史，为什么下一个请求还要重新算？一个模型的权重明明放得下，为什么长上下文请求一多，服务仍然会被显存卡住？把缓存搬到 CPU 后，为什么命中率提高了，首 token 延迟却可能变差？",
    "slug": "2026-11-06-kv-cache-optimization",
    "path": "blogs/tech/2026-11-06-kv-cache-optimization.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2026-10-29",
    "title": "注意力的代价及优化：FlashAttention、Linear Attention、Sparse Attention 和 Compressed Attention",
    "excerpt": "长上下文为什么贵？“Attention 是平方复杂度”只回答了一部分。GPU 要算 Query 和 Key 的匹配，要把数据从显存搬到计算单元，还要为后续生成保存历史状态。即使两个方案的 FLOPs 一样，实际速度也可能不同；即使显存占用降",
    "slug": "2026-10-29-attention-cost-and-optimization",
    "path": "blogs/tech/2026-10-29-attention-cost-and-optimization.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2026-10-12",
    "title": "投机解码：从 Draft Model 到 MTP、EAGLE-3",
    "excerpt": "之前讨论企业 Agent 的推理优化时，Serving 层提到过投机解码：小模型先猜一段，大模型一次验证，连续猜中的 token 就能一起提交。这里把这个过程展开，再看看传统 Draft Model、DeepSeek 的 MTP 和 EAG",
    "slug": "2026-10-12-speculative-decoding",
    "path": "blogs/tech/2026-10-12-speculative-decoding.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2026-09-22",
    "title": "从 Logits 到答案: LLM 的输出头和决策模型",
    "excerpt": "上一篇讨论 Jev 和 Decision Model 时，我把重点放在任务形态上：业务需要的是有限选项，为什么还要让大语言模型先生成字符串？",
    "slug": "2026-09-22-llm-output-side-and-laya",
    "path": "blogs/tech/2026-09-22-llm-output-side-and-laya.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2026-09-21",
    "title": "当 Agent 不再需要生成：从 Jev 看结构化输出之后的决策模型",
    "excerpt": "一个 Agent 要在网页搜索、数据库查询、文件读取和人工询问四个工具中选择下一步。程序最终只需要一个枚举值，但我们通常会把几千个 token 的上下文交给大语言模型，再让它逐 token 写出一段 JSON。",
    "slug": "2026-09-21-jev-structured-output-decision-model",
    "path": "blogs/tech/2026-09-21-jev-structured-output-decision-model.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2026-09-18",
    "title": "Agent 服务配置设计：哪些应该动态化，哪些应该在启动时确定",
    "excerpt": "很多 Agent 服务最初只有一套配置：代码里的默认值，加上一组环境变量。",
    "slug": "2026-09-18-agent-service-configuration",
    "path": "blogs/tech/2026-09-18-agent-service-configuration.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2026-09-18",
    "title": "企业 Agent 推理优化：先识别任务形状，再选择优化方法",
    "excerpt": "企业里讨论 Agent 性能时，最常听到的是：“27B Dense 和 35B-A3B 到底谁更快？”“要不要上量化？”“Serving 框架该选哪一个？”",
    "slug": "2026-09-18-agent-inference-optimization",
    "path": "blogs/tech/2026-09-18-agent-inference-optimization.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2026-08-27",
    "title": "异步执行的思想：阻塞、协程与事件循环",
    "excerpt": "做 Agent 开发时有一个很典型的场景：主 Agent 在一轮任务里要调用一堆工具和外部服务——查天气、查日历、检索文档、调用模型 API。这些调用之间大多没有强先后依赖，你不必等天气结果回来才能发起检索。",
    "slug": "2026-08-27-understanding-async-execution",
    "path": "blogs/tech/2026-08-27-understanding-async-execution.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2026-07-20",
    "title": "从模型到 Agent 服务：Harness 解决了哪些问题",
    "excerpt": "调用一次大模型很简单：组织 messages，发起请求，拿到输出。",
    "slug": "2026-07-20-agent-harness",
    "path": "blogs/tech/2026-07-20-agent-harness.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2026-07-07",
    "title": "多 Agent 业务开发实践：如何减少 Token 消耗和等待时间",
    "excerpt": "做多 agent 系统时，很多人会认为：只要把任务拆给更多 agent，系统就会更聪明、更快。",
    "slug": "2026-07-07-multi-agent-token-latency",
    "path": "blogs/tech/2026-07-07-multi-agent-token-latency.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2026-06-20",
    "title": "Agent 上下文压缩技术实现：为什么不是“把历史总结一下”这么简单",
    "excerpt": "Agent 上下文压缩需要同时管理消息结构、当前任务、工具结果与历史归档。摘要只是其中一个环节。",
    "slug": "2026-06-20-agent-context-compression",
    "path": "blogs/tech/2026-06-20-agent-context-compression.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2026-06-18",
    "title": "MySQL 和 PostgreSQL 底层技术对比：从 Agent 项目为什么偏爱 Postgres 说起",
    "excerpt": "最近看很多 agent 项目时，会发现一个有意思的现象：它们越来越自然地把 PostgreSQL 放在状态中心的位置。",
    "slug": "2026-06-18-mysql-postgresql-internals",
    "path": "blogs/tech/2026-06-18-mysql-postgresql-internals.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2026-06-17",
    "title": "Agent 沙箱运行时隔离：容器、受限进程、MicroVM 与 WASM 的技术路线对比",
    "excerpt": "Agent 沙箱需要同时管理执行入口、文件、网络、资源与生命周期。选用 Docker、Kubernetes 或虚拟机之后，平台仍要明确这些边界：",
    "slug": "2026-06-17-agent-sandbox-runtime-isolation",
    "path": "blogs/tech/2026-06-17-agent-sandbox-runtime-isolation.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2026-06-14",
    "title": "Agent Subagent 机制设计：它到底是什么，为什么有用？",
    "excerpt": "主 agent 可以把子任务委派给另一个 agent loop。运行时通常将这项能力暴露为工具：主 agent 给出任务与上下文，运行时启动 subagent，执行完成后再把结果交回。",
    "slug": "2026-06-14-agent-subagent-mechanism",
    "path": "blogs/tech/2026-06-14-agent-subagent-mechanism.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2026-06-07",
    "title": "AI Agent 多租户工作区隔离：从文件存储到沙箱容器的架构设计",
    "excerpt": "AI Agent 和传统 SaaS 有一个关键差异：Agent 不是只读数据库、返回 JSON，它需要在真实的操作系统环境里执行代码、读写文件、安装依赖。当一个平台要服务多个用户、每个用户有多个对话时，一个根本问题就出现了——如何为 Age",
    "slug": "2026-06-07-agent-workspace-isolation",
    "path": "blogs/tech/2026-06-07-agent-workspace-isolation.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2026-01-25",
    "title": "从 Function Call 到 Skills：Agent 运行能力的历史发展",
    "excerpt": "Function Call、Tool Call、MCP、CLI 和 Skills 分别涉及调用意图、工具接口、外部连接、命令执行与任务组织。一次工具调用由模型发起，runtime 执行请求，再把结果填回上下文。",
    "slug": "2026-01-25-tool-call-and-skills",
    "path": "blogs/tech/2026-01-25-tool-call-and-skills.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2025-12-30",
    "title": "项目记忆文件：CLAUDE.md / AGENTS.md",
    "excerpt": "CLAUDE.md 和 AGENTS.md 保存项目长期有效的工作说明。coding agent 进入仓库时，runtime 将这些说明加载进模型上下文，让构建命令、目录约定和验证要求随项目一起维护。",
    "slug": "2025-12-30-project-memory-files",
    "path": "blogs/tech/2025-12-30-project-memory-files.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2025-09-15",
    "title": "ArkTS 动静态迁移：静态分析兜底 + AI Agent 修复的混合架构",
    "excerpt": "鸿蒙 ArkTS 是一个以 TypeScript 为底、专为方舟运行时定制的静态强类型语言。它禁用了 any、unknown、解构赋值、for...in、运行时动态属性增删等大量 TypeScript 动态特性，强制所有类型在编译期完全确定",
    "slug": "2025-09-15-arkts-migration-tool",
    "path": "blogs/tech/2025-09-15-arkts-migration-tool.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2024-09-03",
    "title": "Redis 面试笔记",
    "excerpt": "这篇笔记整理 Redis 面试中最常见的问题：数据结构、线程模型、持久化、过期和淘汰、分布式锁、主从哨兵、Cluster，以及缓存场景题。写法偏复习向，先给结论，再补充版本差异和容易说错的点。",
    "slug": "2024-09-03-redis-notes",
    "path": "blogs/tech/2024-09-03-redis-notes.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2024-08-20",
    "title": "Java 语言面试笔记",
    "excerpt": "这篇笔记整理 Java 面试中最常见的基础问题：语言特性、面向对象、常用类、集合、并发和 JVM 相关机制。写法偏复习向，先给能直接回答面试官的结论，再补容易说错的版本差异和边界。",
    "slug": "2024-08-20-java-notes",
    "path": "blogs/tech/2024-08-20-java-notes.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2024-08-20",
    "title": "Python 语言面试笔记",
    "excerpt": "这篇笔记按语法、数据类型、函数、面向对象、内存管理、异常、并发和标准库整理 Python 面试问题，便于按主题复习和查阅。",
    "slug": "2024-08-20-python-notes",
    "path": "blogs/tech/2024-08-20-python-notes.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2024-04-15",
    "title": "MySQL 面试笔记",
    "excerpt": "这篇笔记整理 MySQL 面试中最常见的问题：范式、存储引擎、SQL 执行流程、InnoDB 存储结构、索引、事务、锁、日志和常见调优。写法偏复习向，先给直接结论，再补充面试里容易被追问的细节。",
    "slug": "2024-04-15-mysql-notes",
    "path": "blogs/tech/2024-04-15-mysql-notes.md"
  },
  {
    "category": "tech",
    "categoryName": "技术分享",
    "date": "2024-03-20",
    "title": "C++ 语言面试笔记",
    "excerpt": "这篇笔记写于 2024 年初准备面试时，也是我整理博客的第一篇。内容按面试中常被追问的路径组织：内存与对象表示、资源管理、面向对象、现代 C++ 和 STL。",
    "slug": "2024-03-20-cpp-notes",
    "path": "blogs/tech/2024-03-20-cpp-notes.md"
  }
];
