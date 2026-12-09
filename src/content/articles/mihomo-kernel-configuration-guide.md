---
title: "Mihomo 内核配置与使用指南：YAML 结构、DNS 与分流实战"
description: "深入解析 Mihomo（原 Clash.Meta）内核的核心配置文件结构，涵盖混合端口、DNS Fake-IP/Redir-Host、Sniffer 域名嗅探、策略组与规则集配置及排错要点。"
category: "客户端教程"
tags: ["Mihomo", "Clash.Meta", "YAML配置", "DNS分流", "客户端教程"]
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
verifiedAt: "2026-12-09"
readingTime: "10 分钟阅读"
featured: false
mainKeyword: "Mihomo 内核配置指南"
searchIntent: "操作教程"
answerFirst: "Mihomo（原 Clash.Meta）是目前生态最活跃的开源代理内核，驱动着 Clash Verge Rev、FlClash、Clash Nyanpasu、Mihomo Party 等主流客户端。掌握 Mihomo 配置的核心在于理解五个区块：基础端口与模式（mixed-port/mode）、DNS 与 fake-ip 设置、sniffer 域名嗅探、proxy-groups 策略组以及 rules/rule-providers 分流规则。"
keywords: ["Mihomo 内核", "Mihomo 配置教程", "Clash.Meta 配置", "Mihomo YAML", "Mihomo DNS 设置"]
dataStatus: "基于当前主流客户端规范与排错流程整理"
---

## 先说结论（Answer-First）

**Mihomo（原 Clash.Meta）** 是当前桌面端与软路由领域事实上的标准代理内核。与早已停止更新的经典 Clash 内核相比，Mihomo 完整支持 **VLESS（含 Reality）、Hysteria2、TUIC v5、WireGuard、AnyTLS** 等新一代传输协议，并内置了更强大的域名嗅探（Sniffer）、GeoSite/MRS 二进制规则集与多路并发测速机制。

对于普通用户，使用 [Clash Verge Rev](/clients/) 等图形化客户端导入订阅即可自动生成配置；但如果你希望排查 DNS 污染、优化晚高峰流媒体与 AI 工具分流，或在 Linux 服务器/软路由上直接维护 YAML 配置文件，理解 Mihomo 的核心配置段落至关重要。

---

## 一、Mihomo 配置文件的五大核心区块

一份完整的 Mihomo `config.yaml` 从上到下通常由五个逻辑模块组成，数据流向如下：

```text
入站流量 (mixed-port / tun)
       │
       ▼
[1. Sniffer 域名嗅探] ──▶ 从 TLS/HTTP/QUIC 流量中还原真实域名
       │
       ▼
[2. DNS 模块解析] ──▶ 区分国内/海外域名，返回真实 IP 或 Fake-IP
       │
       ▼
[3. Rules / Rule-Providers 规则匹配] ──▶ 自上而下逐条比对
       │
       ▼
[4. Proxy-Groups 策略组] ──▶ 决定直连、自动测速选优或指定地区节点
       │
       ▼
[5. Proxies / Proxy-Providers 出站节点] ──▶ 加密发送至机场服务器
```

### 核心配置项速查表

| 配置区块 | 关键字段 | 作用说明 | 常见踩坑点 |
| :--- | :--- | :--- | :--- |
| **基础全局** | `mixed-port`、`mode`、`ipv6` | 定义本地监听端口、运行模式与 IPv6 开关 | 端口被其他程序占用会导致内核启动失败 |
| **域名嗅探** | `sniffer` | 在收到纯 IP 请求时，通过握手包提取域名重新匹配规则 | 未开启时，TUN 模式下部分 App 规则无法生效 |
| **DNS 解析** | `dns`、`enhanced-mode` | 防止 DNS 污染，协调本地与远端解析 | 未配置 `nameserver-policy` 易导致国内 CDN 绕路 |
| **TUN 虚拟网卡** | `tun`、`stack` | 在系统三层接管全机流量 | Windows 下 `system` 与 `gvisor` 栈兼容性有差异 |
| **规则与策略** | `proxy-groups`、`rules` | 控制不同网站/App 走哪条线路 | 忘记在末尾写 `MATCH` 兜底规则会导致配置校验报错 |

---

## 二、标准 Mihomo 精简配置模板详解

下面是一个符合当前 Mihomo 规范的清晰配置骨架（适用于覆写脚本或自建配置）。注意本地控制接口统一使用占位符表示，实际部署时按客户端默认回环监听即可：

```yaml
# 1. 基础设置
mixed-port: 7897
allow-lan: false
mode: rule
log-level: warning
ipv6: false
unified-delay: true
tcp-concurrent: true
external-controller: <本地回环地址>:<控制端口>

# 2. 域名嗅探（强烈建议开启，提升 TUN 模式与规则命中率）
sniffer:
  enable: true
  parse-pure-ip: true
  sniff:
    HTTP:
      ports: [80, 8080-8880]
      override-destination: true
    TLS:
      ports: [443, 8443]
    QUIC:
      ports: [443, 8443]
  skip-domain:
    - "Mijia Cloud"
    - "+.push.apple.com"

# 3. DNS 配置（Fake-IP 模式，兼顾低延迟与防污染）
dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "time.*.com"
    - "ntp.*.com"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query
  proxy-server-nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query
```

### 关键参数原理解读

1. **`unified-delay: true`**：开启统一延迟测试，消除不同协议（如 Shadowsocks 与 VLESS）因握手次数不同带来的测速偏差，让测速结果更贴近真实首包体验。
2. **`tcp-concurrent: true`**：当目标域名解析出多个 IP 时并发尝试连接并取最快响应，对海外多线路网站尤为有效。
3. **`proxy-server-nameserver`**：专门用于解析**机场节点自身域名**的 DNS 服务器。如果不单独指定，在本地 DNS 异常或分流混乱时容易形成“解析节点域名需要代理，但代理还没连上”的死锁。

---

## 三、Fake-IP 与 Redir-Host 该怎么选？

在 Mihomo 的 `dns.enhanced-mode` 中，最常引起争议的就是 `fake-ip` 与 `redir-host`：

| 对比维度 | Fake-IP（推荐默认） | Redir-Host |
| :--- | :--- | :--- |
| **工作原理** | 内核立刻返回一个 `198.18.x.x` 假 IP 给应用，真正发包时再由内核或远端节点解析真实 IP | 内核先向 DNS 查询真实 IP，再把真实 IP 返回给应用进行连接 |
| **响应速度** | 极快，省去本地等待海外 DNS 解析的耗时 | 较慢，部分域名需要等本地完成解析才能发起连接 |
| **防 DNS 泄漏** | 极强，海外域名直接交给代理节点远端解析 | 需严格配置 `fallback` 与 `fallback-filter`，配置不当易泄漏 |
| **主要缺点** | 少数局域网工具、游戏反作弊或抓包软件可能无法识别假 IP | 配置复杂度高，且容易受本地运营商 DNS 劫持干扰 |

**实用建议**：95% 的日常用户直接使用 **Fake-IP** 即可；如果某个内网服务、NAS 或特定游戏在 Fake-IP 下异常，只需将其域名加入 `fake-ip-filter` 白名单，而不必整体退回 Redir-Host。遇到 IP 归属地显示错乱时，可结合 [DNS 异常与 IP 显示不正确的排查指南](/troubleshooting/) 检查是否存在 DNS 泄漏。

---

## 四、策略组（Proxy-Groups）与 MRS 规则集

机场提供的订阅（如 [EdgeNova](/brands/edgenova/)、[极连云](/brands/jilianyun/)、[光年机场](/brands/lightyear/) 等）通常已预置好合理的策略组。如果你需要自定义覆写（Merge / Script），推荐了解三种最常用的策略组类型：

- **`select`（手动选择）**：最稳定的主策略组，完全由你决定当前使用的节点，避免看视频或登录银行/AI 账号时 IP 频繁跳动触发风控。
- **`url-test`（自动测速）**：每隔固定时间（如 300 秒）对组内节点测速，自动切换至延迟最低的节点。适合作为二级分组（例如“香港自动”），**不建议**直接用于对 IP 稳定性要求极高的 AI 对话或支付业务。
- **`fallback`（故障转移）**：严格按列表顺序使用第一个可用节点，只有当首选节点超时失败时才切换至备用节点。既保证 IP 稳定，又具备断线自愈能力。

### 为什么推荐 MRS 二进制规则集？
Mihomo 新版本引入了 `format: mrs`（Mihomo Rule Set）格式。相比传统的纯文本 `.yaml` 规则集，MRS 经过编译压缩，**内存占用可降低 50%–70%，加载速度提升数倍**，特别适合内存有限的软路由或老旧设备。

---

## 五、在图形化客户端中安全地自定义配置

不要直接去修改机场订阅下载下来的原始 YAML 文件，因为**下次更新订阅时你的修改会被完全覆盖**。正确做法是使用客户端的 **覆写（Override / Merge）** 功能：

1. 在 Clash Verge Rev 中，进入「订阅（Profiles）」→ 右键点击你的订阅 → 选择 **扩展覆写配置（Edit Rules / Merge）**。
2. 仅写入你需要覆盖的字段（例如追加自定义直连规则 `prepend-rules` 或修改 `fake-ip-filter`）。
3. 保存后重启内核，在「日志（Logs）」面板中观察是否有 `YAML parse error` 或红色报错。

如果你想对比不同客户端对 Mihomo 覆写脚本的支持程度，可以查阅 [客户端教程中心](/clients/)；若还在挑选原生支持 Mihomo 最新协议的机场，建议先看 [2026 机场推荐排行榜](/recommend/2026-airport-ranking/) 与 [机场横向对比](/compare/)。

---

## 六、常见误区与排错思路

1. **盲目开启 `ipv6: true`**：如果本地宽带或机场节点并未完整部署 IPv6 出口，强制开启反而会导致部分网站先尝试 IPv6 超时再回退 IPv4，表现为网页卡顿 5–10 秒才打开。
2. **YAML 缩进使用 Tab 键**：YAML 严格要求使用**空格**缩进（通常为 2 个空格），混入 Tab 字符或中文冒号会直接导致内核拒绝启动。
3. **把所有问题都归咎于内核或机场**：当出现部分网站打不开时，应区分是「规则漏判（客户端配置问题）」、「本地 DNS 缓存污染（系统层问题）」还是「目标网站屏蔽了该节点 IP（服务端/风控问题）」。可参考 [代理连接成功但部分网站打不开怎么办](/troubleshooting/) 逐层定位。

---

## 七、常见问题（FAQ）

### Q1：Mihomo 内核需要经常手动升级吗？
不需要每天追新。一般每 2–3 个月随客户端（如 Clash Verge Rev）更新一次稳定版即可；只有当机场启用了新传输协议（如新版 AnyTLS 或 Hysteria2 特性）或官方修复了高危漏洞时，才需要及时更新内核。

### Q2：为什么日志里大量出现 `connect error` 或 `i/o timeout`？
首先看目标域名：如果是某个特定海外服务报错，可能是该节点出口被目标站限流或屏蔽；如果是**所有**节点同时报 `i/o timeout`，则大概率是本地网络断网、防火墙拦截，或机场入口线路正在维护/遭受晚高峰拥堵。

### Q3：如何验证我的 Mihomo 配置语法完全正确？
在终端中运行 `mihomo -t -f config.yaml` 即可进行静默配置校验。若输出 `configuration file ... test is successful`，说明语法与规则引用全部通过；若有错误，命令行会精确提示出错的行号与字段名。
