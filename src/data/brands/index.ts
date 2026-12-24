/**
 * 机场梯 JICHANG TI — 12家机场品牌统一数据库 (Phase 03)
 * 全站所有品牌卡片、排行榜、套餐对比表、双侧边栏与 12 个独立品牌详情页均统一读取本文件。
 * 严格遵循：
 * - 固定排序：1 边缘节点 -> 2 极连云 -> 3 光年梯 -> 4~12 按原始配置顺序
 * - 仅展示实际存在的参考套餐，不把年付折算价冒充月付，不编造折扣
 * - 优惠码与折后价清晰注明「参考资料，适用条件以结账页实时显示为准」
 */

export type BillingCycleKey = 'monthly' | 'quarterly' | 'halfYear' | 'annual' | 'oneTime';

export interface PlanTier {
  name: string;
  priceCny: number;
  priceLabel: string;
  traffic: string;
  billingCycle: '月付' | '季付' | '半年付' | '年付' | '一次性';
  note?: string;
}

export interface BrandFaq {
  q: string;
  a: string;
}

export interface AirportBrand {
  id: string;
  rank: number;
  tier: 'flagship' | 'featured' | 'standard';
  tierLabel: string;
  name: string;
  englishName: string;
  slug: string;
  logo: string;
  description: string;
  position: string;
  lineType: string;
  lineCategory: 'IPLC 专线' | 'IEPL 专线' | 'BGP 中转 + 专线';
  nodeCount: string;
  regions: string[];
  protocols: string[];
  trafficMultiplier: string;
  deviceSupport: string;
  monthlyPlans: PlanTier[];
  quarterlyPlans: PlanTier[];
  halfYearPlans: PlanTier[];
  annualPlans: PlanTier[];
  oneTimePlans: PlanTier[];
  startingPriceLabel: string;
  startingTrafficLabel: string;
  couponCode: string;
  couponNote: string;
  registrationUrl: string;
  registrationUrls?: string[];
  lastVerified: string;
  dataStatus: string;
  relatedArticles: string[];
  categories: string[];
  architectureDetail: string;
  clientNotes: string[];
  faqs: BrandFaq[];
}

export const AIRPORT_BRANDS: AirportBrand[] = [
  {
    id: 'edgenova',
    rank: 1,
    tier: 'flagship',
    tierLabel: '第一主推 · 旗舰推荐',
    name: '边缘节点',
    englishName: 'EdgeNova',
    slug: 'edgenova',
    logo: '/images/brands/bianyuanjiedian.webp',
    description:
      '边缘节点以全线 IPLC 专线为核心定位，提供多周期套餐选择，适合希望了解专线架构、月度流量和不限时流量方案的用户。重点展示线路信息、套餐结构与多设备使用条件。',
    position: '全线 IPLC 专线旗舰方案 · 月付/年付/不限时全周期覆盖',
    lineType: '全线 IPLC 专线',
    lineCategory: 'IPLC 专线',
    nodeCount: '200+ 节点（参考资料）',
    regions: ['香港', '日本', '新加坡', '台湾', '美国', '欧洲等主流地区'],
    protocols: ['Shadowsocks', 'Trojan', 'V2Ray / Clash 订阅'],
    trafficMultiplier: '参考倍率 1x',
    deviceSupport: '支持 Windows / macOS / iOS / Android 多设备客户端',
    monthlyPlans: [
      {
        name: '标准月付方案',
        priceCny: 22,
        priceLabel: '¥22 / 月',
        traffic: '120GB / 月',
        billingCycle: '月付',
        note: '参考月付原价记录，优惠后以实际结账页为准',
      },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [
      {
        name: '限时年付方案',
        priceCny: 89,
        priceLabel: '¥89 / 年',
        traffic: '以官网当前年付档位为准',
        billingCycle: '年付',
        note: '参考限时年付记录，不折算冒充月付展示',
      },
    ],
    oneTimePlans: [
      {
        name: '不限时流量包',
        priceCny: 168,
        priceLabel: '¥168（不限时）',
        traffic: '200GB 不限时',
        billingCycle: '一次性',
        note: '适合低频或备用专线需求',
      },
    ],
    startingPriceLabel: '¥22/月起（限时年付 ¥89）',
    startingTrafficLabel: '120GB/月 · 不限时 200GB',
    couponCode: 'xk808',
    couponNote: '参考优惠码 xk808（不同参考页对折后价记录存在差异，适用条件以实时结账页为准）',
    registrationUrl: 'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    registrationUrls: [
      'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    ],
    lastVerified: '2026-12-09',
    dataStatus: '已按参考资料建档 · 实时价格与优惠以官网为准',
    relatedArticles: [
      'airport-evaluation-methodology-2026',
      'clash-verge-rev-mihomo-guide',
      'shadowrocket-ios-setup-guide',
    ],
    categories: ['稳定机场', '专线机场', '高性价比机场', '新手机场推荐'],
    architectureDetail:
      '边缘节点主打全线 IPLC 内网专线传输结构，参考资料记录覆盖 200+ 节点且采用 1x 参考倍率，兼顾日常月付高频使用与 200GB 不限时流量包等多元周期需求。',
    clientNotes: [
      '桌面端推荐使用 Clash Verge Rev（Mihomo 内核）直接导入订阅链接并开启规则模式。',
      'iOS 端可使用 Shadowrocket 导入订阅，并将延迟测速模式调整为 CONNECT。',
      '如需多终端同时使用，建议在结账前于品牌页面核对对应档位的在线设备限制。',
    ],
    faqs: [
      {
        q: '边缘节点的限时年付 ¥89 和月付 ¥22 有什么区别？',
        a: '月付 ¥22 / 120GB 为周期月度方案；¥89 为参考限时年付活动档位，两者计费周期与适用流量规则不同，本站分开列出而不将年付折算冒充月付。',
      },
      {
        q: '参考优惠码 xk808 是否对所有套餐都生效？',
        a: '不同活动周期下优惠码适用范围可能调整，请在边缘节点结账页输入 xk808 核对最终应付金额。',
      },
    ],
  },
  {
    id: 'jilianyun',
    rank: 2,
    tier: 'featured',
    tierLabel: '第二重点推荐',
    name: '极连云',
    englishName: 'JiLianYun',
    slug: 'jilianyun',
    logo: '/images/brands/jilianyun.webp',
    description:
      '极连云采用 IPLC 专线与多站 BGP 中转相结合的线路架构，提供不同流量档位及多周期套餐。重点展示月度流量跨度、套餐价格、线路结构与客户端兼容资料。',
    position: '全 IPLC 专线 + 多站 BGP 中转 · 100GB 至 1TB 完整流量梯度',
    lineType: '全 IPLC 专线 + 多站 BGP 中转',
    lineCategory: 'IPLC 专线',
    nodeCount: '150+ 节点（参考资料）',
    regions: ['香港', '日本', '新加坡', '台湾', '美国', '欧洲等地区'],
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    trafficMultiplier: '参考倍率 1x',
    deviceSupport: '支持 Windows / macOS / iOS / Android / 路由器主流客户端',
    monthlyPlans: [
      { name: '入门月付 100GB', priceCny: 18, priceLabel: '¥18 / 月', traffic: '100GB / 月', billingCycle: '月付' },
      { name: '进阶月付 200GB', priceCny: 32, priceLabel: '¥32 / 月', traffic: '200GB / 月', billingCycle: '月付' },
      { name: '大流量月付 500GB', priceCny: 61, priceLabel: '¥61 / 月', traffic: '500GB / 月', billingCycle: '月付' },
      { name: '旗舰月付 1TB', priceCny: 122, priceLabel: '¥122 / 月', traffic: '1TB / 月', billingCycle: '月付' },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [
      {
        name: '年付体验方案',
        priceCny: 96,
        priceLabel: '¥96 / 年',
        traffic: '以官网当前年付体验档位为准',
        billingCycle: '年付',
      },
    ],
    oneTimePlans: [
      {
        name: '不限时 600GB 流量包',
        priceCny: 399,
        priceLabel: '¥399（不限时）',
        traffic: '600GB 不限时',
        billingCycle: '一次性',
      },
    ],
    startingPriceLabel: '¥18/月起（100GB–1TB）',
    startingTrafficLabel: '100GB–1TB/月 · 不限时 600GB',
    couponCode: 'JLY888',
    couponNote: '参考优惠码 JLY888（适用档位与折扣规则以结账页实时显示为准）',
    registrationUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    lastVerified: '2026-12-09',
    dataStatus: '已按参考资料建档 · 实时价格与优惠以官网为准',
    relatedArticles: [
      'airport-evaluation-methodology-2026',
      'proxy-protocols-comparison',
      'clash-verge-rev-mihomo-guide',
    ],
    categories: ['稳定机场', '专线机场', '大流量机场', '高性价比机场', '低门槛月付机场'],
    architectureDetail:
      '极连云结合全 IPLC 专线与多站 BGP 中转入口，提供从 100GB、200GB、500GB 到 1TB 的清晰月度阶梯，同时保留 ¥96 年付体验与 600GB 不限时大流量包，覆盖轻度至重度流量需求。',
    clientNotes: [
      '支持 V2Ray、Trojan、Shadowsocks 三类通用协议，Clash Verge Rev、v2rayN 与 Shadowrocket 均可直接导入。',
      '大流量 500GB/1TB 档位适合高码率视频、云端同步与长期桌面办公场景。',
    ],
    faqs: [
      {
        q: '极连云哪一档套餐更适合初次体验？',
        a: '入门月付 ¥18 / 100GB 门槛较低，适合先验证本地宽带下的晚高峰体验，后续再按需升级至 200GB / 500GB / 1TB 档位。',
      },
      {
        q: '极连云支持哪些代理协议？',
        a: '参考资料显示支持 V2Ray、Trojan 与 Shadowsocks，兼容主流桌面与移动端客户端。',
      },
    ],
  },
  {
    id: 'lightyear',
    rank: 3,
    tier: 'featured',
    tierLabel: '第三重点推荐',
    name: '光年梯',
    englishName: 'LightYear',
    slug: 'lightyear',
    logo: '/images/brands/guangnianti.webp',
    description:
      '光年梯以 IPLC 物理专线为核心资料，提供多种流量档位，并有独享专线方案。重点展示协议支持、线路结构、套餐梯度和独立专线选项。',
    position: '全程 IPLC 物理专线 · 支持 VLESS/Hysteria2 与独享专线方案',
    lineType: '全程 IPLC 物理专线（可选独享专线）',
    lineCategory: 'IPLC 专线',
    nodeCount: '120+ 节点（参考资料）',
    regions: ['香港', '日本', '新加坡', '台湾', '美国等核心地区'],
    protocols: ['VLESS', 'Trojan', 'Hysteria 2'],
    trafficMultiplier: '参考倍率 1x',
    deviceSupport: '支持 Mihomo / Clash Verge Rev / Shadowrocket / sing-box 新协议客户端',
    monthlyPlans: [
      { name: '标准月付 110GB', priceCny: 18, priceLabel: '¥18 / 月', traffic: '110GB / 月', billingCycle: '月付' },
      {
        name: '独享专线方案',
        priceCny: 680,
        priceLabel: '¥680 / 月',
        traffic: '独立专线资源（以官网定制说明为准）',
        billingCycle: '月付',
        note: '面向团队或高独立性线路需求',
      },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [
      { name: '参考年付方案', priceCny: 89, priceLabel: '¥89 / 年', traffic: '以官网当前年付档位为准', billingCycle: '年付' },
    ],
    oneTimePlans: [],
    startingPriceLabel: '¥18/月起（年付 ¥89 · 独享 ¥680/月）',
    startingTrafficLabel: '110GB/月起 · 可选独享专线',
    couponCode: 'GNT80',
    couponNote: '参考优惠码 GNT80（适用套餐与有效期以结账页为准）',
    registrationUrl: 'https://Rumors.gntaff.com/#/?code=5bgItxnH',
    lastVerified: '2026-12-09',
    dataStatus: '已按参考资料建档 · 实时价格与优惠以官网为准',
    relatedArticles: [
      'proxy-protocols-comparison',
      'clash-verge-rev-mihomo-guide',
      'dns-tun-routing-explained',
    ],
    categories: ['稳定机场', '专线机场', '低门槛月付机场', '高性价比机场'],
    architectureDetail:
      '光年梯采用全程 IPLC 物理专线并支持 VLESS、Trojan 与 Hysteria 2 新一代传输协议；除 ¥18 / 110GB 常规月付及 ¥89 年付外，亦提供 ¥680/月 独享专线选项。',
    clientNotes: [
      '由于包含 VLESS 与 Hysteria 2 协议，桌面端请务必使用 Mihomo 内核（Clash Verge Rev）而非已停更的旧版 Clash 内核。',
      'iOS 端请将 Shadowrocket 更新至最新版本以确保 Hysteria 2 节点正常解析。',
    ],
    faqs: [
      {
        q: '为什么光年梯需要新版 Mihomo 内核？',
        a: '光年梯提供 VLESS 与 Hysteria 2 协议节点，旧版 Clash 原版内核无法识别这两类新协议字段，使用 Clash Verge Rev（Mihomo）即可完整兼容。',
      },
      {
        q: '独享专线方案 ¥680/月 适合什么场景？',
        a: '适合对带宽独立性、IP 隔离或团队固定连接有更高要求的进阶与商业用户；个人日常使用选择 ¥18/月 或年付档位即可。',
      },
    ],
  },
  {
    id: 'speedworld',
    rank: 4,
    tier: 'standard',
    tierLabel: '品牌档案 · 04',
    name: '速界',
    englishName: 'SpeedWorld',
    slug: 'speedworld',
    logo: '/images/brands/sujie.webp',
    description:
      '速界以 IEPL 企业级专线作为主要线路资料，提供不同流量级别的套餐，并覆盖桌面和部分游戏主机客户端使用场景。具体协议和设备支持以当前品牌资料为准。',
    position: 'IEPL 企业级专线 · 150GB–1200GB 大跨度月流量与主机场景',
    lineType: 'IEPL 企业级专线',
    lineCategory: 'IEPL 专线',
    nodeCount: '160+ 节点（参考资料）',
    regions: ['香港', '日本', '新加坡', '台湾', '美国', '韩国等地区'],
    protocols: ['V2Ray', 'Trojan'],
    trafficMultiplier: '以官网实时节点标注为准',
    deviceSupport: 'Windows、macOS、iOS、Android、PS、Xbox 等（按客户端/网关方式）',
    monthlyPlans: [
      {
        name: '基础月付起步档',
        priceCny: 25,
        priceLabel: '¥25 / 月起',
        traffic: '150GB–1200GB / 月（多档可选）',
        billingCycle: '月付',
        note: '参考月付 ¥25 起（历史活动起步记录 ¥15，以实时页面为准）',
      },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [
      {
        name: '参考年付起步档',
        priceCny: 255,
        priceLabel: '¥255 / 年起',
        traffic: '多档年付流量可选',
        billingCycle: '年付',
      },
    ],
    oneTimePlans: [],
    startingPriceLabel: '¥25/月起（年付 ¥255 起）',
    startingTrafficLabel: '150GB–1200GB / 月',
    couponCode: 'sujie888',
    couponNote: '参考优惠码 sujie888（适用条件以结账页为准）',
    registrationUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    lastVerified: '2026-12-09',
    dataStatus: '已按参考资料建档 · 实时价格与优惠以官网为准',
    relatedArticles: [
      'airport-evaluation-methodology-2026',
      'dns-tun-routing-explained',
      'proxy-troubleshooting-handbook',
    ],
    categories: ['专线机场', '大流量机场', '稳定机场'],
    architectureDetail:
      '速界主打 IEPL 企业级专线与 160+ 参考节点，月流量覆盖 150GB 至 1200GB 区间，除常规桌面与移动设备外亦兼顾部分游戏主机（PS / Xbox）网络代理场景。',
    clientNotes: [
      '常规电脑与手机使用 V2Ray / Trojan 兼容客户端（如 Clash Verge Rev、v2rayN、Shadowrocket）。',
      '游戏主机场景需配合局域网网关、路由器代理或开启客户端局域网共享与 UDP 转发。',
    ],
    faqs: [
      {
        q: '速界的历史活动价 ¥15 与常规月付 ¥25 如何区分？',
        a: '常规参考月付起步为 ¥25，¥15 仅为历史活动起步记录，实际下单请以速界官网当前套餐页为准。',
      },
    ],
  },
  {
    id: 'kuaili',
    rank: 5,
    tier: 'standard',
    tierLabel: '品牌档案 · 05',
    name: '快狸',
    englishName: 'KuaiLi',
    slug: 'kuaili',
    logo: '/images/brands/kuaili.webp',
    description:
      '快狸以 BGP 网络优化中转与专线备份为主要资料方向，提供多档流量套餐。重点展示入门套餐、流量选择和多设备支持资料。',
    position: 'BGP 三网优化中转 + 专线备份 · ¥15 低门槛月付起步',
    lineType: 'BGP 三网优化中转 + 专线备份',
    lineCategory: 'BGP 中转 + 专线',
    nodeCount: '140+ 节点（参考资料）',
    regions: ['香港', '日本', '新加坡', '台湾', '美国等常用地域'],
    protocols: ['V2Ray', 'Shadowsocks'],
    trafficMultiplier: '以官网实时节点标注为准',
    deviceSupport: '支持 Windows / macOS / Android / iOS 多设备',
    monthlyPlans: [
      { name: '入门月付 50GB', priceCny: 15, priceLabel: '¥15 / 月', traffic: '50GB / 月', billingCycle: '月付' },
      { name: '进阶月付 250GB', priceCny: 35, priceLabel: '¥35 / 月', traffic: '250GB / 月', billingCycle: '月付' },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [],
    oneTimePlans: [],
    startingPriceLabel: '¥15/月起（250GB ¥35/月）',
    startingTrafficLabel: '50GB–500GB / 月',
    couponCode: 'kl888',
    couponNote: '参考优惠码 kl888（适用条件以结账页为准）',
    registrationUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    lastVerified: '2026-12-09',
    dataStatus: '已按参考资料建档 · 实时价格与优惠以官网为准',
    relatedArticles: [
      'clash-verge-rev-mihomo-guide',
      'shadowrocket-ios-setup-guide',
      'proxy-troubleshooting-handbook',
    ],
    categories: ['低门槛月付机场', '高性价比机场', '新手机场推荐'],
    architectureDetail:
      '快狸以 BGP 三网优化中转搭配专线备份为线路特点，参考节点 140+，提供 ¥15 / 50GB 轻门槛入门月付与 ¥35 / 250GB 中大流量档位，适合按实际月耗灵活选择。',
    clientNotes: [
      '采用 V2Ray 与 Shadowsocks 通用协议，几乎兼容全平台新旧代理客户端。',
      '轻度查阅资料可选 50GB 入门档，常态观影与办公可考虑 250GB 及以上档位。',
    ],
    faqs: [
      {
        q: '快狸的 BGP 中转 + 专线备份架构有什么特点？',
        a: '日常通过三网优化 BGP 入口降低跨网延迟，同时保留专线备份以增强复杂时段下的线路冗余。',
      },
    ],
  },
  {
    id: 'kosing',
    rank: 6,
    tier: 'standard',
    tierLabel: '品牌档案 · 06',
    name: '可信云',
    englishName: 'Kosing Cloud',
    slug: 'kosing',
    logo: '/images/brands/kexinyun.webp',
    description:
      '可信云以 IEPL 专线与多协议客户端支持为主要资料方向，提供轻量套餐与不同流量档位。重点展示套餐门槛、协议支持和适用设备。',
    position: 'IEPL 专线 + VLESS/Trojan 轻量起步方案',
    lineType: 'IEPL 专线',
    lineCategory: 'IEPL 专线',
    nodeCount: '110+ 节点（参考资料）',
    regions: ['香港', '日本', '新加坡', '台湾', '美国等常用地域'],
    protocols: ['VLESS', 'Trojan'],
    trafficMultiplier: '以官网实时节点标注为准',
    deviceSupport: '支持 Mihomo / Clash Verge Rev / Shadowrocket / v2rayN / v2rayNG',
    monthlyPlans: [
      { name: '轻量月付 60GB', priceCny: 15, priceLabel: '¥15 / 月', traffic: '60GB / 月（多档至 600GB）', billingCycle: '月付' },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [
      { name: '参考年付方案', priceCny: 96, priceLabel: '¥96 / 年', traffic: '以官网年付档位说明为准', billingCycle: '年付' },
    ],
    oneTimePlans: [],
    startingPriceLabel: '¥15/月起（年付 ¥96）',
    startingTrafficLabel: '60GB–600GB / 月',
    couponCode: 'kxy80',
    couponNote: '参考优惠码 kxy80（适用条件以结账页为准）',
    registrationUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    lastVerified: '2026-12-09',
    dataStatus: '已按参考资料建档 · 实时价格与优惠以官网为准',
    relatedArticles: [
      'proxy-protocols-comparison',
      'clash-verge-rev-mihomo-guide',
      'shadowrocket-ios-setup-guide',
    ],
    categories: ['低门槛月付机场', '专线机场', '高性价比机场', '新手机场推荐'],
    architectureDetail:
      '可信云采用 IEPL 专线传输与 VLESS / Trojan 协议组合，参考节点 110+，起步门槛 ¥15 / 60GB，最高可扩展至 600GB/月，并配备 ¥96 参考年付档位。',
    clientNotes: [
      '包含 VLESS 协议支持，建议桌面端使用 Clash Verge Rev（Mihomo 内核）或新版 v2rayN。',
    ],
    faqs: [
      {
        q: '可信云适合哪些用户群体？',
        a: '起步月付 ¥15 / 60GB 且走 IEPL 专线架构，适合预算克制但希望体验专线与 VLESS/Trojan 协议的轻中度用户。',
      },
    ],
  },
  {
    id: 'yunjiexian',
    rank: 7,
    tier: 'standard',
    tierLabel: '品牌档案 · 07',
    name: '云界线',
    englishName: 'YunJieXian',
    slug: 'yunjiexian',
    logo: '/images/brands/yunjiexian.webp',
    description:
      '云界线以 IEPL 基础专线为核心资料方向，展示套餐价格、优惠条件、线路架构及客户端支持信息。',
    position: 'IEPL 基础专线 · Shadowsocks / Trojan 通用兼容',
    lineType: 'IEPL 基础专线',
    lineCategory: 'IEPL 专线',
    nodeCount: '120+ 节点（参考资料）',
    regions: ['以当前品牌节点列表为准（涵盖亚太及欧美常用区）'],
    protocols: ['Shadowsocks', 'Trojan'],
    trafficMultiplier: '以当前品牌页面为准',
    deviceSupport: '兼容 Clash / Mihomo / Shadowrocket 等主流客户端（并发数以官网为准）',
    monthlyPlans: [
      {
        name: '基础月付套餐',
        priceCny: 22,
        priceLabel: '¥22 / 月（原价）',
        traffic: '以当前品牌页面为准',
        billingCycle: '月付',
        note: '参考优惠后 ¥15.40/月，优惠适用条件待确认',
      },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [],
    oneTimePlans: [],
    startingPriceLabel: '原价 ¥22/月（参考折后 ¥15.40）',
    startingTrafficLabel: '流量与并发以官网页面为准',
    couponCode: 'yjx888',
    couponNote: '参考优惠码 yjx888（折后 ¥15.40/月适用条件待确认，以结账页为准）',
    registrationUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    lastVerified: '2026-12-09',
    dataStatus: '已验证 HTTPS 注册页可访问 · 流量与优惠条件以官网为准',
    relatedArticles: [
      'airport-evaluation-methodology-2026',
      'clash-verge-rev-mihomo-guide',
    ],
    categories: ['专线机场', '高性价比机场'],
    architectureDetail:
      '云界线以 IEPL 基础专线为主体，参考节点 120+，采用 Shadowsocks 与 Trojan 经典通用协议，月付参考原价 ¥22（参考折后记录 ¥15.40/月，具体流量额度与并发规则请在注册页实时核对）。',
    clientNotes: [
      'Shadowsocks 与 Trojan 协议对老设备与全平台客户端兼容性极佳。',
    ],
    faqs: [
      {
        q: '云界线的优惠后价格 ¥15.40/月 是否直接生效？',
        a: '¥15.40/月 为参考优惠后记录，原价为 ¥22/月；具体是否需输入 yjx888 或限定周期请在官网结账页确认。',
      },
    ],
  },
  {
    id: 'dalaoyun',
    rank: 8,
    tier: 'standard',
    tierLabel: '品牌档案 · 08',
    name: '大佬云',
    englishName: 'DaLaoYun',
    slug: 'dalaoyun',
    logo: '/images/brands/dalaoyun.webp',
    description:
      '大佬云以多线 IEPL 与多地 BGP 网络结构为主要资料方向，适合重点展示线路组合、多终端使用及不同套餐条件。',
    position: '多线 IEPL + 多地 BGP 混合冗余 · 180+ 节点覆盖',
    lineType: '多线 IEPL + 多地 BGP',
    lineCategory: 'BGP 中转 + 专线',
    nodeCount: '180+ 节点（参考资料）',
    regions: ['亚太核心节点与多地落地覆盖（以官网实时列表为准）'],
    protocols: ['Shadowsocks', 'Trojan'],
    trafficMultiplier: '以当前品牌页面为准',
    deviceSupport: '支持 Windows / macOS / iOS / Android 多终端客户端',
    monthlyPlans: [
      {
        name: '基础月付套餐',
        priceCny: 23,
        priceLabel: '¥23 / 月（原价）',
        traffic: '以当前品牌页面为准',
        billingCycle: '月付',
        note: '参考优惠后 ¥16.10/月，优惠适用条件待确认',
      },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [],
    oneTimePlans: [],
    startingPriceLabel: '原价 ¥23/月（参考折后 ¥16.10）',
    startingTrafficLabel: '180+ 节点 · 流量以官网为准',
    couponCode: 'dly88',
    couponNote: '参考优惠码 dly88（折后 ¥16.10/月适用条件待确认，以结账页为准）',
    registrationUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    lastVerified: '2026-12-09',
    dataStatus: '已按参考资料建档 · 实时价格与优惠以官网为准',
    relatedArticles: [
      'airport-evaluation-methodology-2026',
      'proxy-troubleshooting-handbook',
    ],
    categories: ['专线机场', '稳定机场'],
    architectureDetail:
      '大佬云采用多线 IEPL 结合多地 BGP 的复合网络结构，参考节点规模达 180+，面向注重入口线路组合与多终端兼容的用户。',
    clientNotes: [
      '支持 Shadowsocks 与 Trojan，可无缝导入 Clash Verge Rev、Mihomo 与 Shadowrocket。',
    ],
    faqs: [
      {
        q: '大佬云的参考优惠码是什么？',
        a: '参考优惠码为 dly88，月付参考原价 ¥23，参考优惠后记录为 ¥16.10/月，具体适用条件以结账页显示为准。',
      },
    ],
  },
  {
    id: 'huanqiuti',
    rank: 9,
    tier: 'standard',
    tierLabel: '品牌档案 · 09',
    name: '环球梯',
    englishName: 'HuanQiuTi',
    slug: 'huanqiuti',
    logo: '/images/brands/huanqiuti.webp',
    description:
      '环球梯以 BGP 与 IEPL 混合线路资料为主要介绍方向，重点展示基础套餐、客户端兼容性及线路组合。',
    position: 'BGP 中转 + IEPL 专线混合线路 · 通用协议入门',
    lineType: 'BGP 中转 + IEPL 专线',
    lineCategory: 'BGP 中转 + 专线',
    nodeCount: '100+ 节点（参考资料）',
    regions: ['涵盖主流亚太与欧美落地（以官网列表为准）'],
    protocols: ['Shadowsocks', 'Trojan'],
    trafficMultiplier: '以当前品牌页面为准',
    deviceSupport: '支持全平台 Clash / Shadowrocket / v2rayN 客户端',
    monthlyPlans: [
      {
        name: '基础月付套餐',
        priceCny: 22,
        priceLabel: '¥22 / 月（原价）',
        traffic: '以当前品牌页面为准',
        billingCycle: '月付',
        note: '参考优惠后 ¥15.40/月，优惠适用条件待确认',
      },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [],
    oneTimePlans: [],
    startingPriceLabel: '原价 ¥22/月（参考折后 ¥15.40）',
    startingTrafficLabel: '100+ 节点 · 流量以官网为准',
    couponCode: 'HQ66',
    couponNote: '参考优惠码 HQ66（折后 ¥15.40/月适用条件待确认，以结账页为准）',
    registrationUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    lastVerified: '2026-12-09',
    dataStatus: '已按参考资料建档 · 实时价格与优惠以官网为准',
    relatedArticles: [
      'clash-verge-rev-mihomo-guide',
      'shadowrocket-ios-setup-guide',
    ],
    categories: ['高性价比机场', '新手机场推荐'],
    architectureDetail:
      '环球梯结合 BGP 中转与 IEPL 专线，提供 100+ 参考节点与 Shadowsocks / Trojan 通用协议支持，降低客户端上手门槛。',
    clientNotes: [
      '导入订阅后建议开启规则模式，避免国内应用误走代理消耗流量。',
    ],
    faqs: [
      {
        q: '环球梯月付原价与优惠码是多少？',
        a: '参考月付原价 ¥22，参考优惠码 HQ66（参考折后记录 ¥15.40/月，实际适用条件以官网结账页为准）。',
      },
    ],
  },
  {
    id: 'shandianshu',
    rank: 10,
    tier: 'standard',
    tierLabel: '品牌档案 · 10',
    name: '闪电鼠',
    englishName: 'ShanDianShu',
    slug: 'shandianshu',
    logo: '/images/brands/shandianshu.webp',
    description:
      '闪电鼠以 IEPL 双入口线路结构为主要介绍方向，重点展示入口冗余、套餐选择及客户端使用资料。',
    position: 'IEPL 双入口专线 · 侧重入口冗余结构',
    lineType: 'IEPL 双入口专线',
    lineCategory: 'IEPL 专线',
    nodeCount: '110+ 节点（参考资料）',
    regions: ['亚太及欧美常用落地（以官网列表为准）'],
    protocols: ['Shadowsocks', 'Trojan'],
    trafficMultiplier: '以当前品牌页面为准',
    deviceSupport: '支持 Windows / macOS / iOS / Android 主流代理工具',
    monthlyPlans: [
      {
        name: '基础月付套餐',
        priceCny: 22,
        priceLabel: '¥22 / 月（原价）',
        traffic: '以当前品牌页面为准',
        billingCycle: '月付',
        note: '参考优惠后 ¥15.40/月，优惠适用条件待确认',
      },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [],
    oneTimePlans: [],
    startingPriceLabel: '原价 ¥22/月（参考折后 ¥15.40）',
    startingTrafficLabel: '110+ 节点 · 流量以官网为准',
    couponCode: 'sd88',
    couponNote: '参考优惠码 sd88（折后 ¥15.40/月适用条件待确认，以结账页为准）',
    registrationUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    lastVerified: '2026-12-09',
    dataStatus: '已按参考资料建档 · 实时价格与优惠以官网为准',
    relatedArticles: [
      'airport-evaluation-methodology-2026',
      'proxy-troubleshooting-handbook',
    ],
    categories: ['专线机场', '稳定机场'],
    architectureDetail:
      '闪电鼠突出 IEPL 双入口专线结构与 110+ 参考节点，通过双入口冗余设计减少单入口波动对连接连续性的影响。',
    clientNotes: [
      '若单一入口出现波动，可在客户端策略组中手动切换另一入口节点并配合 URL-Test 核验。',
    ],
    faqs: [
      {
        q: '什么是 IEPL 双入口结构？',
        a: '指在境内提供两个独立的专线入口机房，当某一入口维护或本地运营商路由波动时，可切换另一入口保持连接。',
      },
    ],
  },
  {
    id: 'liulianyun',
    rank: 11,
    tier: 'standard',
    tierLabel: '品牌档案 · 11',
    name: '榴莲云',
    englishName: 'LiuLianYun',
    slug: 'liulianyun',
    logo: '/images/brands/liulianyun.webp',
    description:
      '榴莲云以 IPLC 与 IEPL 组合线路为主要介绍方向，重点展示线路结构、流量套餐、客户端支持及适用场景。',
    position: 'IPLC / IEPL 组合专线 · 双专线协议兼容方案',
    lineType: 'IPLC / IEPL 组合专线',
    lineCategory: 'IPLC 专线',
    nodeCount: '120+ 节点（参考资料）',
    regions: ['亚太与国际常用节点（以官网列表为准）'],
    protocols: ['Shadowsocks', 'Trojan'],
    trafficMultiplier: '以当前品牌页面为准',
    deviceSupport: '支持 Windows / macOS / iOS / Android 主流客户端',
    monthlyPlans: [
      {
        name: '基础月付套餐',
        priceCny: 24,
        priceLabel: '¥24 / 月（原价）',
        traffic: '以当前品牌页面为准',
        billingCycle: '月付',
        note: '参考优惠后 ¥16.80/月，优惠适用条件待确认',
      },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [],
    oneTimePlans: [],
    startingPriceLabel: '原价 ¥24/月（参考折后 ¥16.80）',
    startingTrafficLabel: '120+ 节点 · 流量以官网为准',
    couponCode: 'll88',
    couponNote: '参考优惠码 ll88（折后 ¥16.80/月适用条件待确认，以结账页为准）',
    registrationUrl: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    lastVerified: '2026-12-09',
    dataStatus: '已实测验证 HTTPS 可用（HTTP 200）· 实时价格与优惠以官网为准',
    relatedArticles: [
      'airport-evaluation-methodology-2026',
      'clash-verge-rev-mihomo-guide',
    ],
    categories: ['专线机场', '稳定机场'],
    architectureDetail:
      '榴莲云采用 IPLC 与 IEPL 组合专线架构，参考节点 120+，搭配 Shadowsocks / Trojan 协议，兼顾专线稳定性与广泛客户端适配。',
    clientNotes: [
      '注册入口已实测支持 HTTPS 安全访问；导入订阅后建议使用规则模式进行国内外分流。',
    ],
    faqs: [
      {
        q: '榴莲云的线路架构是什么？',
        a: '参考资料为 IPLC 与 IEPL 组合专线，提供 120+ 参考节点，支持 Shadowsocks 与 Trojan 协议。',
      },
    ],
  },
  {
    id: 'shenxing',
    rank: 12,
    tier: 'standard',
    tierLabel: '品牌档案 · 12',
    name: '神行加速',
    englishName: 'ShenXing',
    slug: 'shenxing',
    logo: '/images/brands/shenxingjiasu.webp',
    description:
      '神行加速以 IEPL 智能选路为主要资料方向，重点展示线路选择、套餐信息和多平台客户端支持。',
    position: 'IEPL 智能选路专线 · 多平台客户端适配',
    lineType: 'IEPL 智能选路',
    lineCategory: 'IEPL 专线',
    nodeCount: '100+ 节点（参考资料）',
    regions: ['亚太与欧美常用节点（以官网列表为准）'],
    protocols: ['Shadowsocks', 'Trojan'],
    trafficMultiplier: '以当前品牌页面为准',
    deviceSupport: '支持 Windows / macOS / iOS / Android 多平台客户端',
    monthlyPlans: [
      {
        name: '基础月付套餐',
        priceCny: 23,
        priceLabel: '¥23 / 月（原价）',
        traffic: '以当前品牌页面为准',
        billingCycle: '月付',
        note: '参考优惠后 ¥16.10/月，优惠适用条件待确认',
      },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [],
    oneTimePlans: [],
    startingPriceLabel: '原价 ¥23/月（参考折后 ¥16.10）',
    startingTrafficLabel: '100+ 节点 · 流量以官网为准',
    couponCode: 'sx0077',
    couponNote: '参考优惠码 sx0077（折后 ¥16.10/月适用条件待确认，以结账页为准）',
    registrationUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    lastVerified: '2026-12-09',
    dataStatus: '已按参考资料建档 · 实时价格与优惠以官网为准',
    relatedArticles: [
      'clash-verge-rev-mihomo-guide',
      'shadowrocket-ios-setup-guide',
    ],
    categories: ['专线机场', '高性价比机场'],
    architectureDetail:
      '神行加速以 IEPL 智能选路为核心资料方向，提供 100+ 参考节点，支持 Shadowsocks 与 Trojan 协议，适合需要简化节点挑选流程的多平台用户。',
    clientNotes: [
      '可结合客户端自动测速策略组（URL-Test）与智能选路节点配合使用。',
    ],
    faqs: [
      {
        q: '神行加速的参考月付价格与优惠码是多少？',
        a: '参考月付原价为 ¥23，参考优惠码为 sx0077（参考优惠后记录 ¥16.10/月，适用条件请以结账页为准）。',
      },
    ],
  },
];

export const TOP_THREE_BRANDS = AIRPORT_BRANDS.slice(0, 3);
export const OTHER_NINE_BRANDS = AIRPORT_BRANDS.slice(3);

export function getBrandBySlug(slug: string): AirportBrand | undefined {
  return AIRPORT_BRANDS.find((b) => b.slug === slug);
}
