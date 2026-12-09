export interface NavItem {
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  name: '机场梯',
  englishName: 'JICHANG TI',
  fullTitle: '机场梯 JICHANG TI',
  domain: 'https://jichangt.my',
  slogan: '山海有路，连接有度。',
  description:
    '机场梯（JICHANG TI）——国风机场推荐、2026 机场排行榜、12 家机场品牌独立档案、套餐价格横向对比与客户端配置指南。重点整理边缘节点、极连云、光年梯等专线与中转机场资料。',
  language: 'zh-CN',
  locale: 'zh_CN',
  /**
   * 索引控制开关：
   * - 本地开发与测试构建默认保持 false（noindex, nofollow + Disallow: /）。
   * - 正式生产上线构建通过环境变量 SITE_INDEXABLE=true（或 Cloudflare Pages 显式配置）切换为 true。
   */
  indexable: process.env.SITE_INDEXABLE === 'true',
  ogImage: '/images/og-default.svg',
  logoHorizontal: '/images/logo-horizontal.svg',
  logoIcon: '/images/logo-icon.svg',
  favicon: '/favicon.svg',
  contactEmail: 'editorial@jichangt.my',
  phase: 'Phase 03 · 12家品牌数据库与三栏国风机场推荐门户',
  updatedAt: '2026-12-09',
} as const;

export const MAIN_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  { label: '机场推荐', href: '/recommendations/' },
  { label: '品牌档案', href: '/brands/' },
  { label: '套餐对比', href: '/compare/' },
  { label: '客户端教程', href: '/clients/' },
  { label: '网络百科', href: '/network/' },
  { label: '故障排查', href: '/troubleshooting/' },
];

export const LEFT_SIDEBAR_QUICK_NAV = [
  { label: '机场推荐', href: '/recommendations/' },
  { label: '机场排行榜', href: '/#rankings' },
  { label: '品牌档案', href: '/brands/' },
  { label: '套餐对比', href: '/compare/' },
  { label: '机场评测', href: '/#brand-reviews' },
  { label: '优惠信息', href: '/#top-three' },
  { label: '客户端教程', href: '/clients/' },
  { label: '网络百科', href: '/network/' },
  { label: '故障排查', href: '/troubleshooting/' },
];

export const HOT_AIRPORT_CATEGORIES = [
  { label: '稳定机场', href: '/recommendations/#stable' },
  { label: '高性价比机场', href: '/recommendations/#value' },
  { label: '低门槛月付机场', href: '/recommendations/#monthly' },
  { label: '专线机场', href: '/recommendations/#iplc' },
  { label: '大流量机场', href: '/recommendations/#high-traffic' },
  { label: '新手机场推荐', href: '/#top-three' },
];

export const HOT_SEARCH_KEYWORDS = [
  '边缘节点',
  '极连云',
  '光年梯',
  'IPLC 专线',
  'IEPL 专线',
  '不限时流量',
  'Clash Verge Rev',
  'Shadowrocket',
];

export const FOOTER_COLUMNS = {
  coreLinks: [
    { label: '2026 机场推荐排行榜', href: '/recommendations/' },
    { label: '12 家品牌档案库', href: '/brands/' },
    { label: '机场套餐价格对比', href: '/compare/' },
    { label: 'Clash / 客户端教程', href: '/clients/' },
    { label: '网络线路与协议百科', href: '/network/' },
    { label: '连接故障排查手册', href: '/troubleshooting/' },
    { label: '全部文章归档', href: '/articles/' },
  ],
  siteLinks: [
    { label: '关于我们', href: '/about/' },
    { label: '评测方法与原则', href: '/guide/' },
    { label: '联系我们', href: '/about/#contact' },
    { label: '隐私政策', href: '/privacy/' },
    { label: '使用说明', href: '/guide/#usage' },
    { label: '站点更新记录', href: '/changelog/' },
  ],
};
