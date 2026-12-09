/**
 * 线路架构与网络连接图谱数据层 (Phase 02)
 */

export interface RouteRecord {
  id: string;
  brandId: string;
  planIds: string[];
  name: string;
  architecture: 'IEPL 专线' | 'IPLC 专线' | 'BGP 公网中转' | '直连';
  entryRegion: string;
  exitRegions: string[];
  protocols: string[];
  multiplier: string;
  updatedAt: string;
}

export const VERIFIED_ROUTES: RouteRecord[] = [];

export interface TopologyConcept {
  id: string;
  step: string;
  title: string;
  en: string;
  summary: string;
  detail: string;
  href: string;
}

/**
 * 模块五「脉络 · 网络连接图谱」结构化知识节点（纯技术原理示意，非真实测速数据）
 */
export const TOPOLOGY_CONCEPTS: TopologyConcept[] = [
  {
    id: 'tun-entry',
    step: '01',
    title: 'TUN 虚拟网卡',
    en: 'Virtual NIC',
    summary: '在操作系统网络层接管应用与终端流量',
    detail: '突破仅浏览器遵循系统代理的局限，使命令行、桌面客户端与 UDP 通信统一进入分流引擎。',
    href: '/articles/dns-tun-routing-explained/#tun-mode',
  },
  {
    id: 'dns-layer',
    step: '02',
    title: 'DNS 解析与防泄漏',
    en: 'Fake-IP / DoH',
    summary: '区分国内外域名解析路径，降低污染风险',
    detail: '通过 Fake-IP 或加密上游 DNS（DoH/DoT）确保国内域名就近命中 CDN、海外域名交由远程解析。',
    href: '/articles/dns-tun-routing-explained/',
  },
  {
    id: 'routing-rules',
    step: '03',
    title: '路由规则与策略组',
    en: 'GEOSITE / GEOIP',
    summary: '依规则集判定直连、指定地域或自动回退',
    detail: '按域名、IP 段与规则优先级将局域网直连、常用国内站直连、流媒体与 AI 服务分流至对应策略组。',
    href: '/articles/clash-verge-rev-mihomo-guide/',
  },
  {
    id: 'protocol-encap',
    step: '04',
    title: '代理协议封装',
    en: 'SS / VLESS / Trojan / Hysteria2',
    summary: '根据网络特征选择 TCP/TLS 或 QUIC/UDP 传输',
    detail: '不同协议在加密开销、握手延迟与弱网抗丢包上各有侧重，需结合线路条件与客户端内核选择。',
    href: '/articles/proxy-protocols-comparison/',
  },
  {
    id: 'transit-path',
    step: '05',
    title: '线路路径与跨境传输',
    en: 'Direct / BGP / IEPL',
    summary: '决定晚高峰稳定性与抖动上限的关键一环',
    detail: '直连受公网出口拥塞影响大；BGP 多线中转改善三网接入；IEPL/IPLC 内网专线进一步降低晚高峰丢包。',
    href: '/articles/airport-evaluation-methodology-2026/',
  },
  {
    id: 'latency-exit',
    step: '06',
    title: '节点落地与延迟概念',
    en: 'Latency / Jitter / Exit IP',
    summary: '综合真连接延迟、丢包率与落地 IP 信誉度',
    detail: '优先使用 URL-Test 观察真实 HTTP 响应，结合抖动和落地地域判断整体连接质量。',
    href: '/articles/proxy-troubleshooting-handbook/',
  },
];
