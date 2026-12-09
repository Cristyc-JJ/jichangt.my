/**
 * 客户端指南数据层 (Phase 02)
 * 完整覆盖：Clash Verge Rev、Mihomo、Shadowrocket、Clash Meta、Windows、macOS、Android、iOS
 */

export interface ClientProfile {
  id: string;
  name: string;
  category: '核心客户端与内核' | '桌面平台' | '移动平台';
  platforms: string[];
  kernel: string;
  summary: string;
  keySteps: string[];
  href: string;
}

export const CLIENT_PROFILES: ClientProfile[] = [
  {
    id: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    category: '核心客户端与内核',
    platforms: ['Windows', 'macOS', 'Linux'],
    kernel: 'Mihomo (Clash Meta)',
    summary: '目前桌面端维护活跃的开源图形客户端，原生支持 Mihomo 内核、订阅覆写、系统代理与服务模式 TUN。',
    keySteps: ['在 Profiles 中导入 Clash 订阅链接', '于 Settings 确认启用 Mihomo 内核', '按需开启系统代理或服务模式 TUN'],
    href: '/articles/clash-verge-rev-mihomo-guide/',
  },
  {
    id: 'mihomo',
    name: 'Mihomo',
    category: '核心客户端与内核',
    platforms: ['全平台核心'],
    kernel: 'Mihomo Core',
    summary: '原 Clash Meta 演进而来的新一代开源代理内核，完整支持 VLESS Reality、Hysteria2、TUIC 与现代 rule-providers。',
    keySteps: ['优先选择带 Mihomo 内核的图形外壳', '核对配置中的 dns 与 tun 字段规范', '定期更新 geodata 地理规则数据库'],
    href: '/articles/clash-verge-rev-mihomo-guide/',
  },
  {
    id: 'shadowrocket',
    name: 'Shadowrocket',
    category: '核心客户端与内核',
    platforms: ['iOS', 'iPadOS'],
    kernel: 'Shadowrocket Engine',
    summary: 'iOS 生态广泛使用的全协议代理工具，支持订阅自动更新、全局路由分流与 CONNECT 真连接测速。',
    keySteps: ['添加 Subscribe 订阅链接并保存', '全局路由保持「配置（Config）」模式', '延迟测试方式切换为 CONNECT'],
    href: '/articles/shadowrocket-ios-setup-guide/',
  },
  {
    id: 'clash-meta',
    name: 'Clash Meta',
    category: '核心客户端与内核',
    platforms: ['Android', '桌面内核'],
    kernel: 'Clash Meta / Mihomo',
    summary: '兼容多协议与规则集的 Clash 现代分支体系，在 Android 与路由器端均有成熟移植版本。',
    keySteps: ['确认客户端已升级至 Meta/Mihomo 分支', '避免混用已停止维护的原版 Clash 规则', '开启规则模式并测试分流命中'],
    href: '/articles/clash-verge-rev-mihomo-guide/',
  },
  {
    id: 'windows',
    name: 'Windows 客户端',
    category: '桌面平台',
    platforms: ['Windows 10 / 11'],
    kernel: 'Clash Verge Rev / v2rayN',
    summary: '重点关注系统代理端口冲突、Windows Defender 放行以及安装 Service Mode 启用虚拟网卡 TUN。',
    keySteps: ['优先选用 Clash Verge Rev 或 Mihomo Party', '排查浏览器扩展是否接管代理端口', '终端开发场景建议开启 TUN 模式'],
    href: '/articles/clash-verge-rev-mihomo-guide/',
  },
  {
    id: 'macos',
    name: 'macOS 客户端',
    category: '桌面平台',
    platforms: ['Apple Silicon / Intel'],
    kernel: 'Clash Verge Rev / Stash',
    summary: '关注 Apple Silicon 原生包选择、系统网络权限授权以及终端 Shell 的代理环境变量与 NO_PROXY 设置。',
    keySteps: ['按芯片架构下载 arm64 或 x64 版本', '首次开启 TUN 需授予系统网络扩展权限', '终端可配合环境变量或全局 TUN 接管'],
    href: '/articles/clash-verge-rev-mihomo-guide/#macos-notes',
  },
  {
    id: 'android',
    name: 'Android 客户端',
    category: '移动平台',
    platforms: ['Android 10+'],
    kernel: 'Clash Meta for Android / FlClash',
    summary: '移动端推荐结合分应用代理（绕过国内银行与高频本地应用）与系统电池优化白名单，保持后台连接稳定。',
    keySteps: ['使用支持 Mihomo 内核的安卓客户端', '将客户端加入系统省电白名单', '按需配置分应用绕过规则'],
    href: '/clients/#android',
  },
  {
    id: 'ios',
    name: 'iOS 客户端',
    category: '移动平台',
    platforms: ['iPhone / iPad'],
    kernel: 'Shadowrocket / Stash / Sing-box',
    summary: '依托 iOS Network Extension 虚拟网卡机制运行，配置简洁，适合结合按需连接（On Demand）与分流规则。',
    keySteps: ['通过正规渠道获取并更新客户端', '启用打开时自动更新订阅', '校园网或认证热点下临时关闭按需连接'],
    href: '/articles/shadowrocket-ios-setup-guide/',
  },
];
