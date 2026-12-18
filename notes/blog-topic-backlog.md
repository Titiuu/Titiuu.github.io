# 博客待写清单

记录日期：2026-10-23，更新日期：2026-12-18。以下是已确认的写作计划，未完成条目的标题暂定，排列不代表写作顺序。完成并发布后勾选对应条目。

## Tech：7 篇（已完成 6 篇，待写 1 篇）

- [x] **[大模型推理批处理调度：请求形状、批处理机制、调度策略和优化目标](../blogs/tech/2026-11-10-llm-batching-scheduling.md)**：已完成。结合请求形状与到达负载，比较静态批处理、连续批处理和分块 Prefill，说明调度器如何权衡延迟、吞吐量和 SLO 达标吞吐量（Goodput）。
- [x] **[KV Cache 优化技术体系：从分页管理到跨节点复用](../blogs/tech/2026-11-06-kv-cache-optimization.md)**：已完成。围绕分页、前缀复用、淘汰、KV 量化、分级存储和缓存感知路由，补充块表、写时复制、哈希与 Radix Tree、引用计数与回收队列，以及加载和路由的成本算例。
- [x] **[注意力的代价及优化：FlashAttention、Linear Attention、Sparse Attention 和 Compressed Attention](../blogs/tech/2026-10-29-attention-cost-and-optimization.md)**：已完成。涵盖计算与访存优化、KV 表示压缩、线性递归状态及稀疏访问；补齐 GLA、DeltaNet、KDA 与 NSA、DSA、CSA/HCA、HISA 的原理、手算示例和成本对比。
- [x] **[大模型推理量化：数值表示、量化误差与 GPU 执行](../blogs/tech/2026-11-26-llm-inference-quantization.md)**：已完成。涵盖权重与激活量化、校准与异常值处理、GPTQ、AWQ、LLM.int8()、SmoothQuant 等算法，以及低精度 GPU 执行和不同推理负载下的收益；补充 SmoothQuant 异常通道规律与配对缩放示意。
- [x] **[大模型分布式推理与多卡部署：并行策略、跨卡通信与阶段分离](../blogs/tech/2026-11-27-distributed-inference-multi-gpu.md)**：已完成。涵盖 DP、TP、PP、EP、SP、CP 六种并行策略，解释跨卡通信、MoE 的 DP Attention + EP、Prefill/Decode 分离，以及负载均衡与部署验证。
- [x] **[Agent 任务评测：从业务验收到持续优化](../blogs/tech/2026-12-09-agent-task-evaluation.md)**：已完成。沿调研、开发、UAT 和生产运营展开，配图解释流水线分工、评估资产流转、难题归因、动态回放及 RL 奖励位置；涵盖模型与部署选型、测试集维护、版本发布和三类 Agent 的指标。
- [ ] **Agent 检索技术**：向量库、RAG、切块策略、倒排索引、BM25、混合检索、reranker 与 Agentic Search。结合已有智能问答服务实践，解释检索机制、适用场景和取舍，与下方 project 配套。

## Project：1 篇

- [ ] **基于 RAG 和 Agentic Search 的智能问答服务**：已有实践待整理。记录实际架构、实现过程、遇到的问题与经验；配套的 Agent 检索 tech 侧重通用机制与技术取舍。

## Paper：4 篇（已完成）

- [x] **[知识蒸馏：从离线 SFT 蒸馏到 On-Policy Distillation](../blogs/papers/2026-08-31-knowledge-distillation.md)**：已完成，阅读及文章日期为 2026-08-31。结合 Hinton KD、GKD 和 MiniLLM 讨论暴露偏差、软标签和序列反向 KL 的梯度分解。

- [x] **[Agentic RL 的数据合成：模拟环境、用户模拟器与自进化的局限](../blogs/papers/2026-12-16-agentic-rl-data-synthesis.md)**：已完成。结合六篇论文讨论在线 rollout、环境合成、用户模拟器协同训练、图灵奖励与真实交互校准。

- [x] **[语音 Agent 新进展：从串行语音链路到全双工与异步思考](../blogs/papers/2026-11-18-realtime-voice-agent-trends.md)**：已完成，文章日期为 2026-11-18。围绕五篇论文与一篇工程文章，介绍串行语音链路的瓶颈、全双工交互、语义状态判断及前后台异步协作；不归入“经典论文解读”系列。
- [x] **[Agentic RL 论文阅读：Search-R1 如何把搜索接进强化学习](../blogs/papers/2026-02-22-search-r1-paper-notes.md)**：已完成，阅读及文章日期为 2026-02-22，不归入“经典论文解读”系列。涵盖交互式 RL、搜索 rollout、检索 token mask、结果奖励与信用分配，并补充后续框架复用证据；不另增 Agentic RL tech。

## 旧文优化：1 篇（已完成）

- [x] 优化[《当 Agent 不再需要生成：从 Jev 看结构化输出之后的决策模型》](../blogs/tech/2026-09-21-jev-structured-output-decision-model.md)：已完成。补充 Schema 编译、文法与栈状态、字节到 token 的约束、mask 与采样循环、缓存优化及格式保证边界，并说明与决策模型概率输出的区别。

## 写作时的约定

- 本清单共 7 篇 tech、1 篇 project、4 篇 paper、1 项旧文优化；已完成 6 篇 tech、4 篇 paper 和 1 项旧文优化，剩余 1 篇 tech、1 篇 project。
- 未确定的论文和案例名称保持待选、待核实，不在笔记阶段预先定论。
- 本文件仅记录选题，不参与前端展示，也不加入 `blog-data.js`。
