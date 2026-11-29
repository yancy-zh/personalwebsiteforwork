import { locales, tr } from './data';
import type { Locale } from './data';

type Picture = { src: string; original?: string; alt: string; width?: number; height?: number };
type Video = { src: string; poster?: string; captions?: string; transcript: string };
type MediaEntry = Partial<Record<'overview' | 'architecture' | 'workflow' | 'engineering' | 'evidence' | 'demoMockup', Picture>> & { demo?: Video; demoGallery?: Picture[] };

// Add approved, localized assets here. Root-relative paths resolve under the deployment base.
const enterpriseVisuals = {
  overview: ['01-scene', ['业务场景：工作现场的项目查询', 'Business scenario: project queries in the field', 'Anwendungsszenario: Projektabfragen vor Ort']],
  architecture: ['03-architecture', ['架构图：MCP 服务层与业务系统的集成', 'Architecture: how the MCP service integrates with business systems', 'Architektur: Integration des MCP-Dienstes in die Fachsysteme']],
  workflow: ['04-flow', ['查询流程：从用户问题到项目详情', 'Query flow from user question to project details', 'Abfrageablauf von der Nutzerfrage bis zu den Projektdetails']],
  demoMockup: ['05-ui-mockup', ['脱敏演示界面示意图', 'Anonymized demo interface mockup', 'Anonymisierter Entwurf der Demo-Oberfläche']],
  engineering: ['02-concept', ['概念图：连接存量业务系统与智能体', 'Concept: connecting existing business systems with agents', 'Konzept: Bestandssysteme mit Agenten verbinden']],
  evidence: ['06-contribution', ['能力成果与个人贡献', 'Delivered capabilities and personal contributions', 'Umgesetzte Funktionen und persönliche Beiträge']],
} as const;

const insuranceVisuals = [
  ['01-needs-budget', ['保障需求与预算', 'Coverage needs and budget', 'Versicherungsbedarf und Budget']],
  ['02-vehicle-profile', ['车辆信息', 'Vehicle profile', 'Fahrzeugprofil']],
  ['03-personalized-results', ['个性化查询结果', 'Personalized search results', 'Personalisierte Suchergebnisse']],
  ['04-multifilter-search', ['多条件筛选', 'Multi-filter search', 'Suche mit mehreren Filtern']],
  ['05-plan-comparison', ['保险方案对比', 'Insurance plan comparison', 'Vergleich der Versicherungstarife']],
  ['06-user-journey', ['用户操作流程', 'User journey', 'Ablauf aus Nutzersicht']],
] as const;

export const caseMedia: Record<string, Partial<Record<Locale, MediaEntry>>> = {
  'insurance-search': Object.fromEntries(locales.map(locale => [
    locale,
    {
      architecture: {
        src: 'media/insurance-search/07-architecture-delivery.svg',
        alt: tr(['系统架构、业务数据流与交付链路', 'System architecture, business data flow and delivery pipeline', 'Systemarchitektur, fachlicher Datenfluss und Bereitstellung'], locale),
        width: 1920,
        height: 1640,
      },
      evidence: {
        src: 'media/insurance-search/health-insurance-dataflow.png',
        alt: tr(['健康险套餐组合配置数据流', 'Data flow for configuring health insurance plan combinations', 'Datenfluss zur Konfiguration von Krankenversicherungskombinationen'], locale),
        width: 2000,
        height: 1300,
      },
      demoGallery: insuranceVisuals.map(([file, labels]) => ({
        src: 'media/insurance-search/' + file + '.svg', alt: tr(labels, locale), width: 1600, height: 1000,
      })),
    },
  ])),
  'enterprise-tool-integration': Object.fromEntries(locales.map(locale => [
    locale,
    Object.fromEntries(Object.entries(enterpriseVisuals).map(([slot, [file, labels]]) => [
      slot,
      { src: 'media/enterprise-tool-integration/' + file + '_1.svg', alt: tr(labels, locale), width: 1600, height: 1000 },
    ])),
  ])),
};
export function assetPath(name: string) {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + name.replace(/^\//, '');
}
