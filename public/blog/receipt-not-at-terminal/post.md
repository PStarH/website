# 有 receipt，不等于它验证了最终代码

Pi-RSI / agent-autoresearch 的 P14 做了一件容易被忽略、却决定结论边界的事：先问一条测试收据究竟对应哪一版代码，再问它是不是最终提交的代码。答案分成两半。收据可以被精确地绑定到某个 checkpoint；但很多收据并没有到达最终 patch 的 digest。

## 先把收据钉在 checkpoint 上

P14 使用固定 revision 的 mini-SWE 数据，匿名获取了成对的 `trajectories.parquet` 和 `patches.parquet`。两份文件的 SHA-256 都与发布的 LFS 元数据一致：前者是 `a996fe79…b159a2e`，后者是 `028e3a1b…c68dc0cf`。这一步证明的是输入文件没有被悄悄替换，不是测试已经覆盖了最终代码。

在 500 条轨迹中，分析器筛出 567 条有完整整数退出码的 standalone pytest receipt。根据 recorder 的 step 语义，step `k` 后的 patch 是 `step_patch_ids[k-1]`；pytest 本身不应修改 tracked files，所以可以用前后 patch 是否相同来判断收据落在哪个 checkpoint。结果是 566 条能绑定到一个精确 checkpoint，另 1 条被标成 ambiguous。于是“这条收据测试了哪一版”在这个子集里是可回答的。

但这不是“它测试了最终提交版”。checkpoint 是过程中的快照，`final_patch_id` 是轨迹提交的终点；两者只有在 digest 相同时才是同一身份。

## 终点才是缺口

在 404 个 binary command group 中，355 个在最终 digest 没有 binary receipt。270 条有 receipt 的轨迹里，237 条至少有一个 stale binary group；只有 28 条有 binary receipt 正好落在最终 digest。这些数字描述的是 receipt 与终点的身份关系：历史上确实跑过命令，不等于最终 patch 也跑过同一个命令。

终点还存在更早的结构问题。500 条轨迹中，最终 patch 有 95 条在 step 序列之外，另有 3 条是 null；因此 final patch 出现在 step sequence 的比例只有 402/500，低于协议要求的 95%，terminal identity gate 失败。不能把缺失的终点快照补出来，也不能把最后一个已知 receipt 静默地贴到提交 patch 上。

所以本文对“最终代码是否有可识别的收据”的讨论，只限于 209 条同时满足两个条件的轨迹：有 receipt，而且 final patch 位于 step sequence。其余有 receipt 但终点在序列外或为 null 的 61 条，终点收据有效性无法由已发布 checkpoint 识别。209 条也不意味着每条都新鲜通过；它只是允许我们谈终点身份的分析边界。

## 哈希键也不是运行环境

P14 还检查了 `(source, argv, cwd)` 这个观察键。加上 cwd 后，重复键之间没有 binary pass/fail conflict；但仍有一个 exact-code conflict：相同 source、参数和工作目录，在不同 step 得到过 pytest exit 4（usage error）和 exit 5（no tests collected）。这不是 pass 与 fail 的矛盾，却说明这个键不能决定完整的终端代码。

原因并不神秘：发布数据中的 runtime fingerprint 没有释放，`runtime_id` 对所有 receipt 都是 null。Python、操作系统、依赖版本、环境变量和进程配置都不在这个键里。依赖闭包也没有发布；只看声明的测试路径只能给出 freshness 的下界，整份 patch 的比较则是上界。于是即使 source、argv、cwd 都相同，也不能把它写成同一次可复现运行。

还要区分“有 binary receipt”和“最终代码通过了测试”。P14 只有把 `pass` 与 `fail` 视为 binary；单独的 exit 0 不足以确认测试真的通过，567 条 receipt 中有 26 条属于 zero exit 但未确认通过。因此 28 条 final-digest binary receipt 说明终点确实出现过可分类的二元结果，却没有把它升级为整份最终 patch 的全面验证。

P14 能支持的主张很具体：在可识别的 checkpoint 上，receipt 的退出码和代码身份可以被审计；对终点，则只能在上述 209 条轨迹内讨论有限的 terminal identity。它不能证明 agent 依赖了某条收据，也不能从 stale receipt 推出终止滞后由此造成。这里测到的是收据暴露与代码身份，不是终止行为的因果实验。

“有 receipt”回答的是“某次观察发生过什么”；“验证最终代码”还必须回答“观察发生时的 source digest 是否就是终点”。少了第二个问题，绿色的 receipt 仍然可能只是过程中的历史记录。
