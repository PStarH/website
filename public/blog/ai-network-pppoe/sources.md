# Sources — ai-network-pppoe

主题来源：2026-12-22 一次家庭网络周期性公网中断的本地诊断与用户提供的光猫只读页面。本文只记录过程与证据边界，不含敏感凭据；所有数字为 21:13 生成时刻快照，监测仍在继续。

## 主证据：本地原始采样与复算

| 相对路径 | 支持 |
| :--- | :--- |
| `NetworkDiagnosis/logs/icmp-2026-12-22.jsonl` | 主监测原始 ICMP 记录（直连 `en0` 与系统路径分离） |
| `NetworkDiagnosis/reports/phase2-cycle.json` | 137 段干净 WAN 中断、9 段 Wi-Fi 相关、99 段瞬时异常、周期统计、预测、暂停空档 |
| `NetworkDiagnosis/scripts/phase2_cycle_analysis.py` | 离线重算、暂停空档剔除、统计与预测模型 |
| `NetworkDiagnosis/logs/phase2/lowfreq-monitor-off-20261222-144934.jsonl` | 主监测暂停期间 20 分钟低频系统工具对照原始数据 |
| `NetworkDiagnosis/reports/phase2-lowfreq.json` | 5 段低频对照中断、网关/ONT/公网流量对照 |
| `NetworkDiagnosis/logs/phase2/fault-capture-predicted-20261222-144223.jsonl` | 14:44 高分辨率捕获：ICMP、HTTPS、持久 TLS、ifstat、系统状态 |
| `NetworkDiagnosis/reports/phase2-capture-1444.json` | 14:44 捕获结构化摘要 |
| `NetworkDiagnosis/logs/phase2/ont-lan-ping-1444.txt` | 14:44 中断窗口内光猫 LAN ping 原始时间戳 |
| `NetworkDiagnosis/logs/phase2/clash-off-state-20261222-155003.jsonl` | Clash/TUN/系统代理退出 20 分钟状态记录 |
| `NetworkDiagnosis/repair_journal.md` | 按时间顺序的实验操作、状态、回滚与结论记录 |

## 用户只读页面与工具结果

| 内容 | 支持 |
| :--- | :--- |
| 光猫设备信息、PON 信息、业务信息、WAN IPv4、用户侧 DHCP、以太网端口状态 | 用户正常登录光猫后提供；PON 428014 秒、Tx 2.2 dBm / Rx -16.8 dBm、路由模式 PPPoE、10.240.26.x 私网、网关 10.240.26.1、“上一次拨号失败原因：ISP服务器断开” |
| 光猫自带 Ping 工具结果（19:16 / 19:31 / 19:35 / 19:38 与正常时段对照） | 故障窗口内公网 30%/70%/90% 丢包、WAN 网关 100% 丢包；正常时段 WAN 网关 0% 丢包 |

## 对外交付文件

| 相对路径 | 用途 |
| :--- | :--- |
| `NetworkDiagnosis/final_report.md` / `final_report.html` | 最终完整过程、证据与结论 |
| `NetworkDiagnosis/NetworkDiagnosis_Final_Report_2026-12-22.pdf` | 给 GPT 审计与电信报修的最终 PDF（位于 Downloads 根目录） |
| `NetworkDiagnosis/carrier_report.md` | 电信完整技术说明与 142 段时间表 |
| `NetworkDiagnosis/telecom_ticket.md` | 10000 / 上门师傅的一页纸 |

## 复算方法

在 `NetworkDiagnosis/` 目录运行：

```sh
python3 scripts/phase2_cycle_analysis.py
python3 scripts/phase2_lowfreq_analysis.py
python3 scripts/phase2_write_final_report.py
```

脚本只读原始日志，不修改网络配置，不读取凭据。
