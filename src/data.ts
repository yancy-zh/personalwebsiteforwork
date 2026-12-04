export const locales = ['zh', 'en', 'de'] as const;
export type Locale = typeof locales[number];
type Translation = readonly [string, string, string];
export const tr = (value: Translation, locale: Locale) => value[locales.indexOf(locale)];
export const profile = {
  name: 'Yao Zhang',
  email: 'woniya3122zy@hotmail.com',
  linkedin: 'https://www.linkedin.com/in/yao-z-0211/',
};

export const domains = {
  'ai-platform': ['AI 平台', 'AI platforms', 'KI-Plattformen'],
  'energy-power': ['能源电力', 'Energy & power', 'Energieversorgung'],
  'finance-insurance': ['金融保险', 'Finance & insurance', 'Finanzen & Versicherung'],
  'smart-display': ['智慧屏与消费电子', 'Smart displays & consumer electronics', 'Smart Displays & Unterhaltungselektronik'],
  'industrial-iot': ['工业物联网', 'Industrial IoT', 'Industrielles IoT'],
} satisfies Record<string, Translation>;

export const stacks = {
  'ai-llm': ['AI 与大模型', 'AI & LLMs', 'KI & Sprachmodelle'],
  'java-microservices': ['Java 微服务', 'Java microservices', 'Java-Microservices'],
  'cv-algorithm': ['CV 与算法工程化', 'Computer vision & algorithm engineering', 'Computer Vision & Algorithmen'],
  'android-gateway': ['Android 与网关', 'Android & gateways', 'Android & Gateways'],
  'python-automation': ['Python 自动化', 'Python automation', 'Python-Automatisierung'],
} satisfies Record<string, Translation>;

type Project = {
  id: string;
  domains: (keyof typeof domains)[];
  stacks: (keyof typeof stacks)[];
  tools: string[];
  title: Translation;
  summary: Translation;
  scope: Translation;
  phases: Translation;
  tradeoffs: Translation;
  evidence: Translation;
} & (
  | { outcome: Translation; technicalRoute?: never }
  | { technicalRoute: { title: Translation; description: Translation }[]; outcome?: never }
);

export const projects: Project[] = [
  {
    id: 'enterprise-tool-integration',
    domains: ['ai-platform', 'energy-power'],
    stacks: ['ai-llm'],
    tools: ['Python', 'MCP', 'LangChain', 'SSE'],
    title: ['企业 AI 工具集成', 'Enterprise AI tool integration', 'Tool-Integration für Unternehmens-KI'],
    summary: ['用统一服务层连接业务 API、命令行和智能体。', 'Connect business APIs, a command-line interface and an agent through a shared service layer.', 'Fach-APIs, Kommandozeile und Agent über eine gemeinsame Serviceschicht anbinden.'],
    scope: ['开发基于 API 契约的集成层，封装项目、合同和流程状态等查询工具。', 'Built an API contract-driven integration layer with tools for project, contract and workflow queries.', 'Eine API-vertragsbasierte Integrationsschicht für Projekt-, Vertrags- und Prozessabfragen entwickelt.'],
    phases: ['梳理接口契约、实现共享服务与工具，并接入 Python CLI、MCP Server 和 LangChain 智能体。', 'Specified API contracts, implemented shared services and tools, and integrated the Python CLI, MCP server and LangChain agent.', 'API-Verträge spezifiziert, gemeinsame Dienste und Tools implementiert und Python-CLI, MCP-Server und LangChain-Agent angebunden.'],
    tradeoffs: ['共用业务查询逻辑，保留各调用入口的协议适配边界。', 'Share business query logic while keeping protocol adaptation at each entry point.', 'Fachliche Abfragelogik wiederverwenden und die Protokollanpassung an den jeweiligen Einstiegspunkten belassen.'],
    evidence: ['可用合成项目数据说明一次查询如何由工具入口进入共享服务。MCP 是公开协议。', 'Synthetic project data can illustrate a query from a tool entry point to the shared services. MCP is a public protocol.', 'Synthetische Projektdaten können den Weg einer Abfrage vom Tool zur Serviceschicht veranschaulichen. MCP ist ein öffentliches Protokoll.'],
    outcome: ['同一服务层支持命令行、MCP 和智能体三种调用入口。', 'The same service layer supports command-line, MCP and agent entry points.', 'Dieselbe Serviceschicht unterstützt Kommandozeile, MCP und Agent als Zugriffswege.'],
  },
  {
    id: 'insurance-search',
    domains: ['finance-insurance'],
    stacks: ['java-microservices'],
    tools: ['Java', 'Spring Boot', 'AWS SQS', 'ELK', 'Jenkins'],
    title: ['保险查询微服务', 'Insurance search microservices', 'Microservices für die Versicherungssuche'],
    summary: ['为保险查询服务加入异步通信、集中日志和持续集成。', 'Add asynchronous messaging, centralized logging and continuous integration to insurance search.', 'Asynchrone Kommunikation, zentrales Logging und kontinuierliche Integration für die Versicherungssuche.'],
    scope: ['实现服务间异步通信，部署集中日志管道，并维护持续集成流程。', 'Implemented asynchronous messaging, deployed a central logging pipeline and maintained CI.', 'Asynchrone Kommunikation implementiert, eine zentrale Logging-Pipeline bereitgestellt und die CI gepflegt.'],
    phases: ['接入消息队列，搭建日志管道，维护 Jenkins 与 Git 交付流程。', 'Integrated the message queue, set up logging and maintained the Jenkins and Git delivery workflow.', 'Die Nachrichtenwarteschlange integriert, die Logging-Pipeline aufgebaut und den Jenkins- und Git-Workflow gepflegt.'],
    tradeoffs: ['通过队列降低服务之间的时间耦合，并使用集中日志支持分布式问题定位。', 'Use a queue to reduce temporal coupling and centralize logs for distributed troubleshooting.', 'Zeitliche Kopplung durch eine Warteschlange reduzieren und Logs für die verteilte Fehlersuche zentral erfassen.'],
    evidence: [
      '健康险套餐组合。按保险公司、险种和职业组定位产品，自动推荐基础套餐。套餐细节一目了然（补助比例、护理类型与日额）。',
      'This anonymized diagram shows how a health insurance plan combination becomes a record that can be maintained and reviewed. First, filter products by insurer, insurance type and occupational group. Then select the base plan and applicable public aid providers. Set the aid percentage, care type and daily allowance, business label (Siegel), and security group. Once saved, the combination list shows the base product, eligibility criteria and linked attributes. The percentage configures public aid, and Siegel serves as a business classification label. The arrows show the logical data flow through the business interface.',
      'Das anonymisierte Diagramm zeigt, wie aus der Produktauswahl ein pflegbarer Datensatz für eine Krankenversicherungskombination entsteht. Zunächst werden Produkte nach Versicherungsgesellschaft, Tariftyp und Berufsgruppe gefiltert. Danach werden der Basistarif und die zuständigen Beihilfeträger ausgewählt. Anschließend werden Beihilfesatz, Pflegeart und Pflegetagegeld, das fachliche Kennzeichen „Siegel“ sowie die Sicherheitsgruppe konfiguriert. Nach dem Speichern zeigt die Kombinationsliste das Basisprodukt, den Geltungsbereich und die zugehörigen Merkmale. Der Prozentsatz dient der Beihilfekonfiguration, das Siegel der fachlichen Klassifizierung. Die Pfeile zeigen den logischen Datenfluss in der Fachoberfläche.',
    ],
    technicalRoute: [
      {
        title: ['查询服务与异步通信', 'Search services and asynchronous messaging', 'Suchdienste und asynchrone Kommunikation'],
        description: ['使用 Java 和 Spring Boot 实现保险查询服务，通过 AWS SQS 在服务之间传递异步消息，降低时间耦合。', 'Use Java and Spring Boot for the insurance search service and AWS SQS to pass asynchronous messages between services, reducing temporal coupling.', 'Java und Spring Boot bilden die Grundlage des Versicherungssuchdienstes. AWS SQS entkoppelt die Dienste zeitlich durch asynchrone Nachrichten.'],
      },
      {
        title: ['日志汇聚与问题定位', 'Centralized logging and troubleshooting', 'Zentrale Protokollierung und Fehlersuche'],
        description: ['通过 ELK 汇聚服务日志，在统一视图中检查错误和运行情况，支持跨服务排查。', 'Use ELK to centralize service logs and inspect errors and runtime activity in one place when troubleshooting across services.', 'ELK bündelt die Dienstprotokolle. Fehler und Laufzeitverhalten lassen sich für die dienstübergreifende Fehlersuche zentral untersuchen.'],
      },
      {
        title: ['持续集成与交付', 'Continuous integration and delivery', 'Kontinuierliche Integration und Bereitstellung'],
        description: ['用 Git 管理代码版本，通过 Jenkins 执行持续集成，将构建与发布纳入可重复的交付流程。', 'Track code versions in Git and run continuous integration with Jenkins to make builds and releases repeatable.', 'Git verwaltet die Codeversionen. Jenkins führt die kontinuierliche Integration aus und macht Builds und Releases wiederholbar.'],
      },
    ],
  },
  {
    id: 'video-vision',
    domains: ['smart-display'],
    stacks: ['cv-algorithm'],
    tools: ['OpenCV', 'TensorFlow', 'GAN'],
    title: ['实时视频姿态算法', 'Pose algorithms for real-time video', 'Posenalgorithmen für Echtzeitvideo'],
    summary: ['将会议场景需求转化为可实现、可验证的视觉算法参数。', 'Translate video meeting requirements into implementable and testable vision parameters.', 'Anforderungen aus Videokonferenzen in umsetzbare und prüfbare Parameter für die Bildverarbeitung übersetzen.'],
    scope: ['实现视频场景中的姿态校正算法，并定义验证指标。', 'Implemented pose correction for video scenarios and defined validation metrics.', 'Posenkorrektur für Videoszenarien umgesetzt und Validierungsmetriken definiert.'],
    phases: ['分析现有算法局限、实现校正流程、定义输入范围与验证口径。', 'Analyzed algorithm limitations, implemented correction and defined input ranges and validation criteria.', 'Grenzen des Verfahrens analysiert, die Korrektur umgesetzt und Eingabebereiche sowie Prüfkriterien definiert.'],
    tradeoffs: ['将单帧处理人数及旋转角度作为验证边界，以便比较不同场景。', 'Define face count and rotation angle as test boundaries for comparing scenarios.', 'Anzahl der Gesichter und Rotationswinkel als Prüfgrenzen für den Vergleich von Szenarien festlegen.'],
    evidence: ['可用获准公开的样本展示输入、输出及相应测试条件。', 'Approved public samples can show inputs, outputs and the corresponding test conditions.', 'Freigegebene Beispiele können Eingaben, Ausgaben und die zugehörigen Prüfbedingungen zeigen.'],
    outcome: ['形成姿态校正实现及其可重复的验证条件。', 'Delivered a pose correction implementation with repeatable validation conditions.', 'Eine Posenkorrektur mit wiederholbaren Validierungsbedingungen umgesetzt.'],
  },
  {
    id: 'gateway-testing',
    domains: ['industrial-iot'],
    stacks: ['android-gateway'],
    tools: ['Android', 'Java', 'RS-485'],
    title: ['工业网关测试工具', 'Industrial gateway testing tools', 'Testwerkzeuge für industrielle Gateways'],
    summary: ['用 Android 工具支持网关协议仿真和硬件回归测试。', 'Use Android tools for gateway protocol simulation and hardware regression testing.', 'Gateway-Protokolle simulieren und Hardware-Regressionstests mit Android-Werkzeugen unterstützen.'],
    scope: ['开发 Android 测试应用及网关接口检查程序，覆盖设备注册、接口和启动环境检查。', 'Developed an Android test app and gateway checks for registration, interfaces and start-up conditions.', 'Eine Android-Testanwendung und Gateway-Prüfungen für Registrierung, Schnittstellen und Startbedingungen entwickelt.'],
    phases: ['实现协议仿真与测试场景，并将接口和硬件检查接入生产测试阶段。', 'Implemented simulations and test scenarios, then provided interface and hardware checks for production testing.', 'Simulationen und Testszenarien umgesetzt und Schnittstellen- sowie Hardwareprüfungen für die Produktionstests bereitgestellt.'],
    tradeoffs: ['将协议仿真与实机检查分别呈现，以区分通信场景和硬件状态。', 'Separate protocol simulation from physical checks to distinguish communication scenarios from hardware state.', 'Protokollsimulation und Geräteprüfung getrennt darstellen, um Kommunikationsszenarien und Hardwarezustände unterscheiden zu können.'],
    evidence: ['可用通用网关和合成测试记录展示检查项与执行顺序。', 'A generic gateway and synthetic test records can illustrate checks and their sequence.', 'Ein generisches Gateway und synthetische Testprotokolle können Prüfschritte und Reihenfolge zeigen.'],
    outcome: ['交付了可重复执行的协议仿真和网关测试能力。', 'Delivered repeatable protocol simulation and gateway checks.', 'Wiederholbare Protokollsimulation und Gateway-Prüfungen bereitgestellt.'],
  },
  {
    id: 'energy-allocation',
    domains: ['energy-power'],
    stacks: ['python-automation'],
    tools: ['Python', 'Vue.js'],
    title: ['能源费用分摊自动化', 'Energy cost allocation automation', 'Automatisierte Energiekostenverteilung'],
    summary: ['按账期计算费用分摊，并在仪表板呈现运行状态。', 'Calculate allocations by billing period and surface operational status in a dashboard.', 'Kosten je Abrechnungszeitraum verteilen und den Betriebsstatus im Dashboard anzeigen.'],
    scope: ['开发 Python 分摊计算及 Vue.js 运行监控页面。', 'Built the allocation logic in Python and a Vue.js monitoring dashboard.', 'Die Kostenverteilung in Python und ein Monitoring-Dashboard in Vue.js umgesetzt.'],
    phases: ['实现比例计算并集成运行指标、部署状态与日志展示。', 'Implemented proportional calculations and integrated metrics, deployment status and logs.', 'Anteilige Berechnungen implementiert und Metriken, Bereitstellungsstatus und Logs integriert.'],
    tradeoffs: ['将账期计算和运行监控拆开呈现，便于分别解释分摊规则和执行情况。', 'Present period-based calculations and monitoring separately so allocation rules and run status can be inspected independently.', 'Abrechnungslogik und Monitoring getrennt darstellen, damit Verteilungsregeln und Ausführungsstatus separat nachvollziehbar sind.'],
    evidence: ['可用合成账期数据演示输入、比例计算与分摊结果。', 'Synthetic billing data can demonstrate the inputs, proportional calculation and allocation output.', 'Synthetische Abrechnungsdaten können Eingaben, anteilige Berechnung und Verteilungsergebnis zeigen.'],
    outcome: ['重复的账期分摊可由系统执行，运行指标及日志可在仪表板查看。', 'The system executes recurring allocations and exposes operational metrics and logs in the dashboard.', 'Das System führt wiederkehrende Verteilungen aus und zeigt Betriebsmetriken und Logs im Dashboard.'],
  },
];

export const facets = [
  { route: 'domains', parameter: 'domain', values: domains },
  { route: 'stacks', parameter: 'stack', values: stacks },
] as const;

export const routes = [
  '', 'projects', 'domains', 'stacks', 'about', 'contact',
  ...projects.map(({ id }) => 'projects/' + id),
  ...facets.flatMap(({ route, values }) => Object.keys(values).map(id => route + '/' + id)),
];

export function path(locale: Locale, route = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + '/' + locale + '/' + (route ? route + '/' : '');
}
