/**
 * 首页 11 大内容模块结构化数据（Phase 02）
 * 严格遵循零虚构原则：不编造机场名称、Logo、套餐价格与性能测速。
 */

export interface ChapterNavItem {
  numeral: string;
  title: string;
  en: string;
  desc: string;
  href: string;
}

export interface RecommendationSlot {
  id: string;
  tag: string;
  title: string;
  role: 'featured' | 'side' | 'sub';
  summary: string;
  criteria: string[];
  href: string;
}

export interface EncyclopediaTopic {
  title: string;
  category: string;
  href: string;
}

export interface CloudEnvGroup {
  groupTitle: string;
  groupEn: string;
  notice: string;
  items: {
    name: string;
    detail: string;
    href: string;
  }[];
}

export interface DiagnosticIssue {
  code: string;
  title: string;
  category: string;
  symptom: string;
  steps: string[];
  href: string;
}

/* 模块一：山河导航（横向章节目录） */
export const CHAPTER_INDEX: ChapterNavItem[] = [
  { numeral: '壹', title: '机场推荐', en: 'Recommendations', desc: '寻路专题与收录口径', href: '/recommendations/' },
  { numeral: '贰', title: '机场评测', en: 'Brand Reviews', desc: '山河档案与线路核验', href: '/brands/' },
  { numeral: '叁', title: '套餐对比', en: 'Plan Matrix', desc: '计费周期与倍率对照', href: '/compare/' },
  { numeral: '肆', title: '客户端教程', en: 'Client Guides', desc: 'Clash / Mihomo / 小火箭', href: '/clients/' },
  { numeral: '伍', title: '网络百科', en: 'Encyclopedia', desc: '协议、专线、DNS 与 TUN', href: '/network/' },
  { numeral: '陆', title: '故障排查', en: 'Diagnostics', desc: '按症状分步定位修复', href: '/troubleshooting/' },
];

/* 模块二：寻路 · 机场推荐（6 大预留专题，一大两小 + 下方专题带） */
export const RECOMMENDATION_SLOTS: RecommendationSlot[] = [
  {
    id: 'flagship',
    tag: '主推机场 · 待导入',
    title: '主推机场与综合观测席位',
    role: 'featured',
    summary:
      '本席位仅在导入经核验的真实品牌、公开套餐与长期晚高峰观测记录后启用。坚持独立口径，不继承其他站点既有主推名单，亦不虚构评分与测速。',
    criteria: ['真实核验的品牌背景与运营记录', '可复核的线路结构（IEPL / BGP / 落地地域）', '折算倍率后的透明有效流量成本'],
    href: '/recommendations/',
  },
  {
    id: 'ranking',
    tag: '机场排行榜',
    title: '2026 机场排行榜（口径就绪）',
    role: 'side',
    summary: '按稳定性、线路冗余、套餐透明度与客户端兼容性四维建档，待实测数据导入后公开排名。',
    criteria: ['统一观测窗口与环境说明', '每次修订均标注更新时间'],
    href: '/recommendations/#ranking-framework',
  },
  {
    id: 'stability',
    tag: '稳定性专题',
    title: '稳定机场与晚高峰观察',
    role: 'side',
    summary: '聚焦 20:00–23:30 国际出口抖动与丢包表现，排查跨网拥塞对远程办公与会议的影响。',
    criteria: ['URL-Test 真连接响应', '多入口容灾与回退'],
    href: '/articles/airport-evaluation-methodology-2026/',
  },
  {
    id: 'value',
    tag: '性价比专题',
    title: '性价比与按量套餐专题',
    role: 'sub',
    summary: '对比月付、季付与不限时按量模型，关注有效流量单价与设备并发限制。',
    criteria: ['避免只看标称流量'],
    href: '/compare/',
  },
  {
    id: 'dedicated',
    tag: '专线机场专题',
    title: 'IEPL / IPLC 专线机场专题',
    role: 'sub',
    summary: '拆解内网专线传输原理、节点倍率折算与落地机房质量评估方法。',
    criteria: ['区分真专线与公网中转'],
    href: '/articles/airport-evaluation-methodology-2026/',
  },
  {
    id: 'selection-guide',
    tag: '选择指南',
    title: '机场选择与避坑指南',
    role: 'sub',
    summary: '从客户端兼容、首月试用到订阅迁移，建立新手与进阶用户的理性选购清单。',
    criteria: ['首月月付验证优先'],
    href: '/articles/airport-evaluation-methodology-2026/',
  },
];

/* 模块七：格物 · 网络技术百科（11 大知识专题） */
export const ENCYCLOPEDIA_TOPICS: EncyclopediaTopic[] = [
  { title: '代理协议', category: '传输层', href: '/articles/proxy-protocols-comparison/' },
  { title: '节点类型', category: '架构', href: '/articles/airport-evaluation-methodology-2026/' },
  { title: 'IPLC 与 IEPL', category: '专线', href: '/articles/airport-evaluation-methodology-2026/' },
  { title: 'BGP 多线', category: '路由', href: '/articles/airport-evaluation-methodology-2026/' },
  { title: 'DNS 解析', category: '域名', href: '/articles/dns-tun-routing-explained/' },
  { title: 'TUN 模式', category: '虚拟网卡', href: '/articles/dns-tun-routing-explained/#tun-mode' },
  { title: 'TCP 与 UDP', category: '协议栈', href: '/articles/proxy-protocols-comparison/' },
  { title: '延迟与丢包', category: '质量', href: '/articles/proxy-troubleshooting-handbook/' },
  { title: 'IPv4 与 IPv6', category: '寻址', href: '/network/' },
  { title: '路由规则', category: '分流', href: '/articles/dns-tun-routing-explained/' },
  { title: 'IP 地址类型', category: '落地', href: '/articles/airport-evaluation-methodology-2026/' },
];

/* 模块八：云端 · AI 与流媒体（双栏结构，不承诺特定节点必可用） */
export const CLOUD_ENV_GROUPS: CloudEnvGroup[] = [
  {
    groupTitle: 'AI 服务网络环境',
    groupEn: 'AI SERVICES',
    notice: '以下为通用网络环境与排错常识，不承诺任何特定节点必然可用。',
    items: [
      {
        name: 'ChatGPT 网络环境',
        detail: '关注出口 IP 信誉度、浏览器 Cookie 与会话期间地域稳定，避免高频切换多国出口触发风控验证。',
        href: '/articles/dns-tun-routing-explained/',
      },
      {
        name: 'Gemini 使用环境',
        detail: '确认出口 IP 归属受支持地域，保持 DNS 与出口地理一致，减少混合解析造成的地区判定异常。',
        href: '/articles/dns-tun-routing-explained/',
      },
      {
        name: 'AI 服务连接问题',
        detail: '排查 WebSocket 长连接中断、终端环境变量未生效、系统时间偏差与本地 TLS 握手异常。',
        href: '/articles/proxy-troubleshooting-handbook/',
      },
    ],
  },
  {
    groupTitle: '流媒体与区域限制',
    groupEn: 'STREAMING MEDIA',
    notice: '平台风控与 IP 段策略动态变化，实际可用性以当前访问环境为准。',
    items: [
      {
        name: 'Netflix',
        detail: '理解自制剧与非自制剧的地区版权库差异，以及数据中心 IP 与原生住宅 IP 在识别上的不同表现。',
        href: '/articles/airport-evaluation-methodology-2026/',
      },
      {
        name: 'YouTube',
        detail: '高码率 4K/8K 播放更依赖持续单线程吞吐与低丢包率，合理配置策略组可避免 CDN 绕路。',
        href: '/articles/proxy-troubleshooting-handbook/#evening-congestion',
      },
      {
        name: '流媒体区域限制与常见网络异常',
        detail: '区分账号归属地与出口 IP 地区，为流媒体域名单独设立固定策略组，排查 DNS 泄漏与缓冲抖动。',
        href: '/articles/dns-tun-routing-explained/',
      },
    ],
  },
];

/* 模块九：问道 · 网络故障排查（完整 8 类问题索引） */
export const DIAGNOSTIC_ISSUES: DiagnosticIssue[] = [
  {
    code: 'Q01',
    title: '订阅导入失败',
    category: '订阅与配置',
    symptom: '拉取订阅报错、超时或节点列表为空',
    steps: ['先关闭当前代理开关再重新拉取订阅', '核对客户端内核是否支持当前订阅格式（推荐 Mihomo）', '切换本地网络或检查系统时间同步'],
    href: '/articles/proxy-troubleshooting-handbook/#subscription-fail',
  },
  {
    code: 'Q02',
    title: '节点连接超时',
    category: '连通性',
    symptom: '全部或部分节点测速 Timeout、无法握手',
    steps: ['切换为 URL-Test / CONNECT 真连接测速', '更新订阅以获取最新入口域名与端口', '排查本地防火墙或杀毒软件拦截'],
    href: '/articles/proxy-troubleshooting-handbook/#connected-no-internet',
  },
  {
    code: 'Q03',
    title: 'DNS 泄漏',
    category: '解析与分流',
    symptom: '海外域名仍走本地运营商解析导致访问异常',
    steps: ['检查配置中是否启用 Fake-IP 或加密 DoH 上游', '关闭浏览器自带冲突的 DoH 或第三方代理扩展', '重启客户端内核并刷新系统 DNS 缓存'],
    href: '/articles/dns-tun-routing-explained/',
  },
  {
    code: 'Q04',
    title: '网络延迟偏高',
    category: '延迟与路由',
    symptom: '网页首字节响应慢、终端输入卡顿',
    steps: ['对照物理距离更近的节点地域（如港/日/新）', '检查是否误走高跳转绕路节点', '在规则模式下确认国内站点走直连'],
    href: '/articles/airport-evaluation-methodology-2026/',
  },
  {
    code: 'Q05',
    title: '晚高峰速度下降',
    category: '高峰拥塞',
    symptom: '每晚 20:00–23:30 明显降速、缓冲或断流',
    steps: ['对比同地域不同入口节点的丢包率', '测试 TCP/TLS 与 QUIC/UDP 协议在当前宽带下的差异', '排除本地 Wi-Fi 信道干扰或路由器负载过高'],
    href: '/articles/proxy-troubleshooting-handbook/#evening-congestion',
  },
  {
    code: 'Q06',
    title: '客户端无法启动',
    category: '桌面环境',
    symptom: 'Windows / macOS 启动闪退或端口被占用',
    steps: ['检查 7890 / 7897 等本地混合端口是否冲突', '核对安装包架构（Apple Silicon 请选 arm64）', '重置损坏的配置文件并重新导入订阅'],
    href: '/articles/clash-verge-rev-mihomo-guide/',
  },
  {
    code: 'Q07',
    title: 'TUN 无法连接',
    category: '虚拟网卡',
    symptom: '开启 TUN 后断网或局域网设备失联',
    steps: ['确认已安装并启动客户端 Service Mode 服务权限', '将局域网私网段加入路由排除列表', '排查是否与企业 VPN 或其他虚拟网卡冲突'],
    href: '/articles/dns-tun-routing-explained/#tun-mode',
  },
  {
    code: 'Q08',
    title: '部分网站无法访问',
    category: '规则分流',
    symptom: '多数网页正常，仅个别站点打不开或提示地区受限',
    steps: ['在客户端连接日志中查看该域名命中了哪条规则', '将该域名临时调整至指定地域策略组测试', '清理浏览器站点缓存后重新验证'],
    href: '/articles/proxy-troubleshooting-handbook/#connected-no-internet',
  },
];
