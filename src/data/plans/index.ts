/**
 * 机场套餐聚合视图层 (Phase 03)
 * 严格从 src/data/brands/index.ts 统一派生，绝不在多处硬编码价格。
 * 排序规则：月付 -> 季付 -> 半年付 -> 年付 -> 一次性；仅展示实际存在的套餐。
 */
import { AIRPORT_BRANDS, type AirportBrand, type PlanTier } from '@data/brands/index';

export interface FlattenedPlanRow {
  brandId: string;
  brandSlug: string;
  brandName: string;
  brandEnglishName: string;
  brandLogo: string;
  rank: number;
  planName: string;
  priceCny: number;
  priceLabel: string;
  traffic: string;
  billingCycle: PlanTier['billingCycle'];
  cycleOrder: number;
  lineType: string;
  lineCategory: AirportBrand['lineCategory'];
  regions: string;
  protocols: string[];
  deviceSupport: string;
  couponCode: string;
  registrationUrl: string;
  registrationUrls?: string[];
  note?: string;
}

const CYCLE_ORDER: Record<PlanTier['billingCycle'], number> = {
  月付: 1,
  季付: 2,
  半年付: 3,
  年付: 4,
  一次性: 5,
};

export function getBrandOrderedPlans(brand: AirportBrand): PlanTier[] {
  return [
    ...brand.monthlyPlans,
    ...brand.quarterlyPlans,
    ...brand.halfYearPlans,
    ...brand.annualPlans,
    ...brand.oneTimePlans,
  ];
}

export const ALL_PLAN_ROWS: FlattenedPlanRow[] = AIRPORT_BRANDS.flatMap((brand) =>
  getBrandOrderedPlans(brand).map((plan) => ({
    brandId: brand.id,
    brandSlug: brand.slug,
    brandName: brand.name,
    brandEnglishName: brand.englishName,
    brandLogo: brand.logo,
    rank: brand.rank,
    planName: plan.name,
    priceCny: plan.priceCny,
    priceLabel: plan.priceLabel,
    traffic: plan.traffic,
    billingCycle: plan.billingCycle,
    cycleOrder: CYCLE_ORDER[plan.billingCycle],
    lineType: brand.lineType,
    lineCategory: brand.lineCategory,
    regions: brand.regions.slice(0, 4).join(' / '),
    protocols: brand.protocols,
    deviceSupport: brand.deviceSupport,
    couponCode: brand.couponCode,
    registrationUrl: brand.registrationUrl,
    registrationUrls: brand.registrationUrls,
    note: plan.note,
  }))
);

export const RANKING_TOPICS = [
  { id: 'all', title: '机场综合推荐榜', desc: '前三固定边缘节点、极连云、光年梯，其余按建档顺序呈现', filter: () => true },
  { id: 'stable', title: '稳定线路专题', desc: '聚焦专线与多入口冗余结构品牌', filter: (b: AirportBrand) => b.categories.includes('稳定机场') },
  { id: 'iplc', title: 'IPLC 专线专题', desc: '主打 IPLC 物理专线或组合专线品牌', filter: (b: AirportBrand) => b.lineCategory === 'IPLC 专线' },
  { id: 'iepl', title: 'IEPL 专线专题', desc: '主打 IEPL 企业级/双入口/智能选路专线品牌', filter: (b: AirportBrand) => b.lineCategory === 'IEPL 专线' },
  { id: 'bgp', title: 'BGP 中转专题', desc: '采用多线 BGP 中转与专线备份架构品牌', filter: (b: AirportBrand) => b.lineCategory === 'BGP 中转 + 专线' },
  { id: 'monthly', title: '月付套餐专题', desc: '提供低门槛或灵活月付周期的品牌', filter: (b: AirportBrand) => b.monthlyPlans.length > 0 },
  { id: 'high-traffic', title: '高流量套餐专题', desc: '覆盖 250GB–1TB+ 月流量档位品牌', filter: (b: AirportBrand) => b.categories.includes('大流量机场') },
  { id: 'value', title: '性价比套餐专题', desc: '注重入门单价或高性价比年付/折后方案', filter: (b: AirportBrand) => b.categories.includes('高性价比机场') },
] as const;
