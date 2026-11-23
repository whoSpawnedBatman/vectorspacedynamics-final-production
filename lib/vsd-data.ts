export type Discipline = 'All' | 'AI Systems' | 'Aerospace' | 'Engineering';

export type ProjectImageKey = 'orbital-telemetry' | 'autonomous-ai' | 'mission-lab';

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  discipline: Exclude<Discipline, 'All'>;
  year: string;
  duration: string;
  summary: string;
  primaryMetric: string;
  primaryMetricLabel: string;
  imageKey: ProjectImageKey;
  imageAlt: string;
  featured?: boolean;
  challenge: string;
  architecture: string;
  outcomes: string[];
}

export interface ServiceOffering {
  number: string;
  id: string;
  title: string;
  discipline: Exclude<Discipline, 'All'>;
  summary: string;
  deliverables: string[];
  engagementMetric: string;
}

export interface InsightArticle {
  id: string;
  title: string;
  discipline: Exclude<Discipline, 'All'>;
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  paragraphs: string[];
}

export interface CompanyMetric {
  value: string;
  unit: string;
  label: string;
  context: string;
}

export const DISCIPLINES: Discipline[] = [
  'All',
  'Aerospace',
  'AI Systems',
  'Engineering',
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'helios-star-tracker',
    title: 'Autonomous Optical Attitude Determination for LEO Constellations',
    client: 'Orbital Sensing Consortium',
    discipline: 'Aerospace',
    year: '2026',
    duration: '11 months',
    summary:
      'Radiation-hardened star-field matching and attitude estimation pipeline designed to keep small satellites locked during eclipse transitions.',
    primaryMetric: '99.98%',
    primaryMetricLabel: 'Attitude lock across 14 orbital passes',
    imageKey: 'orbital-telemetry',
    imageAlt:
      'Satellite optical star-tracker assembly wrapped in gold thermal foil inside a dark vacuum test chamber',
    featured: true,
    challenge:
      'Conventional star trackers experienced multi-second blind spots during rapid thermal shifts along the Earth terminator, degrading optical payload pointing accuracy.',
    architecture:
      'We redesigned the centroid extraction loop using a deterministic sub-pixel estimator paired with a lightweight Kalman-fused gyroscope fallback running natively on flight-grade FPGA logic.',
    outcomes: [
      'Reduced terminator recovery time from 6.4 seconds to 180 milliseconds.',
      'Lowered peak continuous power draw by 28% during sun-lit passes.',
      'Validated across 1,200 hours of thermal-vacuum hardware-in-the-loop testing.',
    ],
  },
  {
    id: 'kestrel-edge-inference',
    title: 'Low-Latency Edge Perception for Autonomous Inspection Craft',
    client: 'Meridian Industrial Infrastructure',
    discipline: 'AI Systems',
    year: '2025',
    duration: '8 months',
    summary:
      'Quantized multi-sensor vision stack performing real-time structural anomaly detection under strict thermal and bandwidth budgets.',
    primaryMetric: '38 ms',
    primaryMetricLabel: 'End-to-end onboard inference latency',
    imageKey: 'autonomous-ai',
    imageAlt:
      'Matte dark anodized aluminum flight computer chassis and precision cable harness under warm rim light',
    challenge:
      'Remote offshore and high-altitude assets lacked reliable uplink bandwidth for cloud-hosted inspection models, causing multi-hour review bottlenecks.',
    architecture:
      'Built a pruned dual-head thermal and RGB vision pipeline compiled to INT8 tensor kernels with deterministic memory allocation and automated drift auditing.',
    outcomes: [
      'Maintained 96.4% precision on micro-fracture classification without cloud connectivity.',
      'Cut post-flight telemetry volume by 84% via onboard keyframe prioritization.',
      'Deployed across 42 field units with zero unscheduled thermal throttles.',
    ],
  },
  {
    id: 'meridian-ground-ops',
    title: 'Fault-Tolerant Ground Telemetry & Command Orchestration',
    client: 'Northstar Flight Operations',
    discipline: 'Engineering',
    year: '2025',
    duration: '9 months',
    summary:
      'Unified pass-scheduling and packet verification architecture synchronizing distributed ground stations with deterministic replay.',
    primaryMetric: '1.4M',
    primaryMetricLabel: 'Telemetry frames verified per day',
    imageKey: 'mission-lab',
    imageAlt:
      'Dark-toned aerospace research and engineering laboratory overlooking a twilight horizon',
    challenge:
      'Fragmented legacy ground scripts created operator handoff delays and made post-pass anomaly reconstruction slow and error-prone.',
    architecture:
      'Engineered an append-only telemetry bus with schema-validated command queues, sub-second playback scrubbing, and automated pass handoff verification.',
    outcomes: [
      'Eliminated manual pass-window reconfiguration across 6 global antenna sites.',
      'Shortened post-pass anomaly root-cause analysis from 4 hours to 19 minutes.',
      'Achieved zero dropped command frames across 14 months of continuous operation.',
    ],
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    number: '01.',
    id: 'applied-ai',
    title: 'Applied AI & Autonomous Systems',
    discipline: 'AI Systems',
    summary:
      'Production machine learning systems built for constrained hardware, verifiable safety envelopes, and real-world physical environments.',
    deliverables: [
      'Onboard perception, sensor fusion, and INT8/FP16 model compression',
      'Deterministic evaluation harnesses and synthetic edge-case simulation',
      'Human-in-the-loop inspection and anomaly triage pipelines',
    ],
    engagementMetric: 'Typical delivery: 10–16 weeks to field pilot',
  },
  {
    number: '02.',
    id: 'mission-engineering',
    title: 'Mission-Critical Software & Hardware Engineering',
    discipline: 'Engineering',
    summary:
      'Resilient embedded firmware, real-time telemetry infrastructure, and high-reliability control platforms engineered for continuous uptime.',
    deliverables: [
      'Real-time telemetry ingestion, replay engines, and command validation',
      'Embedded Rust/C++ flight and field-controller firmware',
      'Hardware-in-the-loop (HIL) automated test benches',
    ],
    engagementMetric: 'Target reliability: 99.95%+ operational availability',
  },
  {
    number: '03.',
    id: 'space-dynamics',
    title: 'Space Systems & Orbital Dynamics',
    discipline: 'Aerospace',
    summary:
      'Guidance, navigation, and control modeling paired with modern ground-segment software for orbital payloads and constellations.',
    deliverables: [
      'Attitude determination and control (ADCS) algorithm design',
      'Constellation pass scheduling and link-budget optimization',
      'Thermal, orbital propagation, and eclipse transition modeling',
    ],
    engagementMetric: 'Flight heritage: LEO & suborbital mission support',
  },
  {
    number: '04.',
    id: 'rd-advisory',
    title: 'Exploratory R&D & Technical Architecture',
    discipline: 'Engineering',
    summary:
      'Focused feasibility programs that turn ambitious scientific hypotheses into testable prototypes and disciplined engineering roadmaps.',
    deliverables: [
      'First-principles trade studies and systems architecture reviews',
      'Rapid functional bench prototypes with quantified risk matrices',
      'Engineering team mentorship and production transition playbooks',
    ],
    engagementMetric: 'Structured in 4-week milestone sprints',
  },
];

export const INSIGHTS: InsightArticle[] = [
  {
    id: 'deterministic-ai-edge',
    title: 'Why Deterministic Verification Matters More Than Model Size at the Edge',
    discipline: 'AI Systems',
    date: 'October 2026',
    readTime: '6 min read',
    author: 'Aman MB',
    excerpt:
      'When inference runs inside an autonomous system with a fixed thermal envelope, predictable worst-case latency outperforms benchmark accuracy.',
    paragraphs: [
      'Most discussions around applied artificial intelligence focus on aggregate accuracy across static datasets. In physical engineering environments—whether on an orbital sensor platform or an industrial inspection rig—average performance is rarely what causes a mission failure. Tail latency, memory fragmentation, and silent distribution shift are the true adversaries.',
      'At Vector Space Dynamics, we design edge perception stacks from the constraint boundary inward. Before selecting a backbone architecture, we lock the power budget, frame deadline, and worst-case recovery path. A compact quantized network whose execution time never exceeds 38 milliseconds is vastly more useful than a larger model that spikes past frame deadlines under thermal load.',
      'Equally important is deterministic replay. Every deployed model ships alongside a bit-exact evaluation harness so engineers can replay anomalous telemetry frames from the field, verify fixes against historical edge cases, and prove that a firmware update improves safety margins without introducing regressions.',
    ],
  },
  {
    id: 'terminator-optical-lock',
    title: 'Holding Optical Lock Across the Earth Terminator',
    discipline: 'Aerospace',
    date: 'August 2026',
    readTime: '5 min read',
    author: 'VSD Guidance Group',
    excerpt:
      'Lessons from thermal-vacuum calibration on balancing stray solar glare against sub-arcsecond star-field tracking.',
    paragraphs: [
      'The transition from orbital night into direct sunrise—the Earth terminator—is one of the most visually striking moments in low Earth orbit, and one of the harshest regimes for optical instruments. Within seconds, stray atmospheric scatter floods baffles while structural mounts experience steep thermal gradients.',
      'Relying purely on mechanical baffling adds mass that small spacecraft cannot spare. Instead, pairing adaptive exposure windowing with tighter gyro-optical fusion allows the attitude loop to bridge brief glare transients without dropping lock or forcing the spacecraft into safe mode.',
      'Our recent hardware-in-the-loop trials demonstrated that treating optical noise modeling as a first-class software control problem yields cleaner pointing stability than over-specifying hardware alone.',
    ],
  },
  {
    id: 'practical-complexity',
    title: 'Engineering Restraint: Building Practical Systems for Complex Problems',
    discipline: 'Engineering',
    date: 'June 2026',
    readTime: '4 min read',
    author: 'Aman MB',
    excerpt:
      'Complexity should live in the problem domain, never in the operational tooling required to maintain the solution.',
    paragraphs: [
      'Deep-technology teams often mistake architectural density for sophistication. Layers of speculative abstraction feel productive during early prototypes, yet they obscure failure modes the moment hardware meets real-world conditions.',
      'Our rule at VSD is straightforward: earn every moving part. Favor explicit state machines over implicit side effects, invest early in observability that engineers actually read, and build clean seams between simulation and production hardware.',
      'Practical engineering does not limit ambition—it is what creates the reliability margin needed to keep exploring what comes next.',
    ],
  },
];

export const COMPANY_METRICS: CompanyMetric[] = [
  {
    value: '18',
    unit: '+',
    label: 'Production Systems Deployed',
    context: 'Across aerospace, autonomous inspection, and industrial R&D',
  },
  {
    value: '99.98',
    unit: '%',
    label: 'Verified Link Reliability',
    context: 'Measured across continuous orbital telemetry passes',
  },
  {
    value: '38',
    unit: 'ms',
    label: 'Edge Inference Budget',
    context: 'Deterministic p99 latency on constrained flight compute',
  },
];
