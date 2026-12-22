# FACT_CHECK — 让 AI 陪我修一次网

核查对象：`public/blog/ai-network-pppoe/post.md`

核查日期：2026-12-22

证据根目录：`NetworkDiagnosis/`（本地诊断证据包，不含敏感凭据）

状态说明：**VERIFIED** = 原始采样/用户只读页面直接支持；**BOUNDARY** = 数字或结论只在本机观测范围内成立；**INFERENCE** = 基于证据的推断，需电信侧日志确认。

| # | 文章中的说法 | 状态 | 精确来源 |
| ---: | :--- | :--- | :--- |
| 1 | 主监测 137 段干净 WAN 中断，低频对照 5 段，合计 142 段。 | **VERIFIED** | `reports/phase2-cycle.json`（clean_wan_count=137，覆盖至 21:13:04）；`reports/phase2-lowfreq.json`（outage_count=5）；`final_report.md` 附录 A |
| 2 | 开始间隔中位 223.507s、均值 223.602s、标准差 0.967s；持续中位 14.983s、均值 14.820s；正常联网均值 208.784s、标准差 0.614s。 | **VERIFIED** | `reports/phase2-cycle.json` `stats`（n=135 / n=137 / n=135） |
| 3 | 手动 Wi-Fi 切换 2s 短中断 9 段、<5s 瞬时异常 99 段，均单独排除。 | **VERIFIED** | `reports/phase2-cycle.json` `wifi_related_count=9`、`transient_count=99`；`scripts/phase2_cycle_analysis.py` `split_outages` |
| 4 | 主监测停测 20 分钟期间仍出现 5 次同签名中断，首次事件与预测差 0.22s。 | **VERIFIED** | `logs/phase2/lowfreq-monitor-off-20261222-144934.jsonl`；`reports/phase2-lowfreq.json`；`logs/phase2/monitor-pause-20261222.json` |
| 5 | Clash Verge/TUN/系统代理退出 20 分钟，230 个采样点确认全关，期间仍出现 5 段干净 WAN 中断。 | **VERIFIED** | `logs/phase2/clash-off-state-20261222-155003.jsonl`；`logs/icmp-2026-12-22.jsonl`；`repair_journal.md` 16:10 节 |
| 6 | 2.4GHz 7 段、5GHz 17 段，周期一致；2.4GHz CCA 92–94%、网关 RTT/超时升高。 | **VERIFIED** | `repair_journal.md` 16:38 节；`reports/phase2-cycle.json`（#40–#63）；`status.sh` 历史记录 |
| 7 | 14:44 高分辨率捕获：光猫 LAN 79 次 ping 全回复；旧 TLS 长连接恢复时收到 Errno 54。 | **VERIFIED** | `logs/phase2/fault-capture-predicted-20261222-144223.jsonl`；`reports/phase2-capture-1444.json`；`logs/phase2/ont-lan-ping-1444.txt` |
| 8 | 光猫 PON 连续连接 428014 秒（约 4.95 天），Tx 2.2 dBm / Rx -16.8 dBm，OLT 认证成功。 | **VERIFIED** | 用户正常登录后提供的只读页面信息；`carrier_report.md` §3.1；`final_report.md` §3 |
| 9 | 光猫 WAN 为路由模式 PPPoE，WAN IP 10.240.26.x 私网，网关 10.240.26.1，上一次拨号失败原因“ISP服务器断开”。 | **VERIFIED** | 用户只读页面信息；`carrier_report.md` §3.1 |
| 10 | 19:35:13 光猫 ping WAN 网关 10.240.26.1 100% 丢包；正常时段两次同目标 0% 丢包。 | **VERIFIED** | 用户光猫自带 Ping 工具结果；`repair_journal.md` 19:35 / 19:38 节；同期 `logs/icmp-2026-12-22.jsonl` #111 |
| 11 | 故障窗口内光猫自身 WAN 网关不可达，PPPoE 会话/WAN 链路本身中断。 | **INFERENCE** | 由 #8–#10 与 Mac 侧网关/光猫 LAN 存活证据推导；仍需电信 BRAS/AAA/OLT/光猫日志确认 |
| 12 | 最可能是 BRAS/ISP 服务器周期性终止 PPPoE 会话，或光猫 PPPoE 客户端/固件掉线。 | **INFERENCE** | 由 #9/#10 与 PON 连续在线推导；不是已由局端日志证明的结论 |
| 13 | 排除 PON 光链路、光功率、光猫整机重启、Mac/Wi-Fi/Clash/路由器 LAN/光猫 LAN 链路。 | **BOUNDARY** | 基于本机采样与用户只读页面；不覆盖未获取的光猫系统日志与 BRAS/OLT 内部记录 |

## 不主张清单

- 不主张已经定位到某个具体 BRAS 设备或某条具体局端策略；局端记录尚未取得。
- 不主张“更换光猫一定修好”；需先核查 BRAS/AAA 会话终止记录，必要时再更换光猫对照。
- 不把 99 个 <5s 瞬时异常等同于 137 段周期 WAN 中断；两者分类不同。
- 不披露宽带账号、密码、完整公网 IP、设备标识号/序列号、SSID、完整 MAC。
