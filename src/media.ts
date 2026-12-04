import { locales, tr } from './data';
import type { Locale } from './data';

type Picture = { src: string; original?: string; alt: string; width?: number; height?: number };
type Video = { src: string; poster?: string; captions?: string; transcript?: string };
type MediaEntry = Partial<Record<'overview' | 'architecture' | 'workflow' | 'engineering' | 'evidence' | 'demoMockup' | 'outcome', Picture>> & { demo?: Video; demoGallery?: Picture[] };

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

const videoVisionVisuals = [
  ['01-project-story', ['实时视频与智能协作方案总览', 'Overview of real-time video and collaboration', 'Übersicht zu Echtzeitvideo und Zusammenarbeit']],
  ['02-roi-compression', ['感兴趣区域（ROI）优先的视频压缩', 'Video compression that prioritizes regions of interest (ROI)', 'Videokompression mit priorisierten Bildbereichen (ROI)']],
  ['03-pose-gaze', ['人体姿态与视线矫正流程', 'Pose and gaze correction workflow', 'Ablauf der Haltungs- und Blickrichtungskorrektur']],
] as const;

export const caseMedia: Record<string, Partial<Record<Locale, MediaEntry>>> = {
  'video-vision': Object.fromEntries(locales.map(locale => [
    locale,
    {
      overview: {
        src: 'media/video-vision/05-personal-contribution.svg',
        alt: tr(['个人贡献：实验室协作、算法落地与现场验证', 'Personal contributions: lab collaboration, algorithm integration and field validation', 'Persönliche Beiträge: Laborzusammenarbeit, Algorithmenintegration und Validierung vor Ort'], locale),
        width: 1800,
        height: 1240,
      },
      architecture: {
        src: 'media/video-vision/06-technical-route.svg',
        alt: tr(['实时视频技术路线：技术栈、处理链路与工程验证', 'Real-time video technical approach: technology stack, processing pipeline and validation', 'Technischer Ansatz für Echtzeitvideo: Technologiestack, Verarbeitungskette und Validierung'], locale),
        width: 1800,
        height: 1700,
      },
      demoGallery: videoVisionVisuals.map(([file, labels]) => ({
        src: 'media/video-vision/' + file + '.svg', alt: tr(labels, locale), width: 1800, height: 1120,
      })),
      evidence: {
        src: 'media/video-vision/07-pose-gaze-comparison.png',
        alt: tr(['AI 生成示意图：视频会议中的姿态与视线矫正前后对比，含面部关键点标注', 'AI-generated illustration comparing pose and gaze before and after correction in a video call, with facial landmarks', 'KI-generierte Illustration zur Haltungs- und Blickrichtungskorrektur in einer Videokonferenz mit Vorher-nachher-Vergleich und Gesichtsmarkierungen'], locale),
        width: 2048,
        height: 1152,
      },
      outcome: {
        src: 'media/video-vision/04-product-experience.svg',
        alt: tr(['视觉算法在智能会议协作中的应用示意', 'Illustration of vision algorithms in meeting collaboration', 'Illustration zu Bildverarbeitungsalgorithmen in der Meeting-Zusammenarbeit'], locale),
        width: 1800,
        height: 1120,
      },
    },
  ])),
  'insurance-search': Object.fromEntries(locales.map(locale => [
    locale,
    {
      demo: {
        src: 'media/insurance-search/my-platform-demo.mp4',
        poster: 'media/insurance-search/my-platform-demo.webp',
      },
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
