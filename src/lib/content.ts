import {
  BarChart3,
  BriefcaseBusiness,
  CalendarCheck,
  ClipboardCheck,
  CreditCard,
  Globe2,
  Handshake,
  LineChart,
  LucideIcon,
  RefreshCw,
  ShieldCheck,
  Target,
  UsersRound
} from "lucide-react";

export const site = {
  name: "Optivize Partners",
  url: "https://www.optivizepartners.org",
  email: "info@optivizepartners.org",
  calendly:
    process.env.NEXT_PUBLIC_CALENDLY_URL ??
    "https://calendly.com/optivizepartners/discovery-call",
  description:
    "Operations and retention consulting for growing companies that need clearer systems, stronger customer loyalty, and scalable execution."
};

export type Service = {
  title: string;
  eyebrow: string;
  description: string;
  outcomes: string[];
  bestFor: string[];
  deliverables: string[];
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "Operational Strategy & Process Design",
    eyebrow: "Clarity",
    description:
      "Translate scattered workflows into operating rhythms, SOPs, dashboards, and ownership models that teams can actually use.",
    outcomes: ["Workflow audits", "SOP design", "KPI dashboards"],
    bestFor: ["Unclear ownership", "Manual handoffs", "Inconsistent delivery"],
    deliverables: ["Current-state map", "Operating rhythm", "Process documentation"],
    icon: ClipboardCheck
  },
  {
    title: "Customer Retention & Loyalty Programs",
    eyebrow: "Retention",
    description:
      "Identify why customers leave, strengthen lifecycle touchpoints, and create loyalty programs that improve long-term value.",
    outcomes: ["Churn analysis", "Lifecycle journeys", "Loyalty frameworks"],
    bestFor: ["Churn risk", "Weak customer touchpoints", "Low repeat engagement"],
    deliverables: ["Retention diagnosis", "Lifecycle map", "Loyalty program blueprint"],
    icon: RefreshCw
  },
  {
    title: "Project & Change Management",
    eyebrow: "Execution",
    description:
      "Move priority initiatives from concept to adoption with structured plans, clear accountability, and cross-functional alignment.",
    outcomes: ["Roadmaps", "Stakeholder alignment", "Launch governance"],
    bestFor: ["Stalled initiatives", "Cross-team misalignment", "Low adoption"],
    deliverables: ["Execution roadmap", "Governance cadence", "Stakeholder plan"],
    icon: Target
  },
  {
    title: "Payment Systems & Subscription Optimization",
    eyebrow: "Revenue",
    description:
      "Reduce friction in recurring revenue operations through better billing flows, payment controls, and subscription processes.",
    outcomes: ["Billing workflow review", "Fraud reduction", "Recovery processes"],
    bestFor: ["Subscription leakage", "Payment friction", "Revenue recovery gaps"],
    deliverables: ["Billing workflow review", "Recovery playbook", "Reporting framework"],
    icon: CreditCard
  },
  {
    title: "Leadership Coaching & Team Enablement",
    eyebrow: "Teams",
    description:
      "Equip leaders with communication frameworks, operating habits, and coaching systems for distributed, multicultural teams.",
    outcomes: ["Leadership routines", "Team playbooks", "Remote enablement"],
    bestFor: ["New managers", "Distributed teams", "Communication drift"],
    deliverables: ["Leadership routines", "Team enablement plan", "Coaching toolkit"],
    icon: UsersRound
  },
  {
    title: "Startup & Entrepreneur Support",
    eyebrow: "Scale",
    description:
      "Help founders build retention-first foundations before growth creates operational drag and inconsistent delivery.",
    outcomes: ["Launch structure", "Founder advisory", "Retention planning"],
    bestFor: ["Founder-led operations", "Early scaling pressure", "Unclear priorities"],
    deliverables: ["90-day operating plan", "Founder advisory sessions", "Scale readiness review"],
    icon: BriefcaseBusiness
  }
];

export const metrics = [
  { value: "15+", label: "years in operations, retention, and project leadership" },
  { value: "3", label: "languages for global and multicultural teams" },
  { value: "5", label: "core systems improved across the client lifecycle" }
];

export const industries = [
  {
    title: "Subscription businesses",
    description:
      "For teams that need stronger retention, cleaner billing workflows, and better recurring revenue discipline.",
    signals: ["Churn is visible but not diagnosed", "Billing issues create support volume", "Lifecycle ownership is fragmented"]
  },
  {
    title: "Service organizations",
    description:
      "For delivery teams that need process clarity, stronger client communication, and operational consistency.",
    signals: ["Delivery depends on individual memory", "Client updates are inconsistent", "Leadership lacks a clear operating view"]
  },
  {
    title: "Startups and scaleups",
    description:
      "For founders moving from improvisation to repeatable systems without losing speed.",
    signals: ["Growth is outpacing process", "Founders are still the routing layer", "Priorities change faster than execution capacity"]
  },
  {
    title: "Marketing and digital operations",
    description:
      "For teams that need better campaign handoffs, reporting discipline, customer journeys, and conversion operations.",
    signals: ["Campaigns launch without shared process", "Reporting is manual", "Customer handoffs lose context"]
  },
  {
    title: "Remote and multicultural teams",
    description:
      "For leaders managing distributed teams that need shared rhythms, documentation, and accountability.",
    signals: ["Time zones slow decisions", "Documentation is uneven", "Team norms are implied instead of explicit"]
  }
];

export const methodology = [
  {
    title: "Diagnose",
    description:
      "Map current workflows, customer friction, team handoffs, KPIs, and operational risks."
  },
  {
    title: "Design",
    description:
      "Create the operating model, retention framework, dashboards, and implementation roadmap."
  },
  {
    title: "Implement",
    description:
      "Put systems into motion with practical documentation, launch planning, and ownership clarity."
  },
  {
    title: "Enable",
    description:
      "Train leaders and teams so the new process becomes a repeatable habit, not a temporary project."
  },
  {
    title: "Measure",
    description:
      "Review adoption, retention indicators, cycle times, and next opportunities for improvement."
  }
];

export const caseStudies = [
  {
    title: "Retention program rebuild",
    challenge:
      "A subscription team had inconsistent customer touchpoints and unclear churn signals.",
    result:
      "Optivize redesigned lifecycle communication, escalation triggers, and loyalty motions so the team could intervene earlier.",
    pattern: "Retention improved when the team stopped treating churn as a final event and started managing earlier signals."
  },
  {
    title: "Operations workflow reset",
    challenge:
      "A growing service organization relied on informal processes that slowed delivery and created ownership gaps.",
    result:
      "Optivize mapped handoffs, clarified responsibilities, and created SOPs that improved visibility across leadership.",
    pattern: "Execution improved once ownership, handoffs, and operating cadence were visible in one shared system."
  },
  {
    title: "Payment process optimization",
    challenge:
      "A recurring revenue operation needed better billing controls and cleaner customer communication around payment issues.",
    result:
      "Optivize strengthened payment workflows, recovery paths, and reporting so revenue operations became easier to manage.",
    pattern: "Revenue recovery became more manageable when payment issues were treated as an operational workflow, not only a finance exception."
  }
];

export const faqs = [
  {
    question: "What type of companies are the best fit for Optivize Partners?",
    answer:
      "Growing companies with operational complexity, customer retention challenges, subscription workflows, or teams that need clearer systems are the strongest fit."
  },
  {
    question: "Is the first consultation free?",
    answer:
      "Yes. The discovery call is designed to understand priorities, surface the highest-leverage opportunities, and determine whether there is a strong fit."
  },
  {
    question: "Does Optivize only advise, or also help implement?",
    answer:
      "Both. Engagements can include diagnosis, strategy, process design, documentation, team enablement, and hands-on implementation support."
  },
  {
    question: "Can Optivize work with international teams?",
    answer:
      "Yes. Claudia Perez brings multicultural leadership experience and works in English, Spanish, and Italian with companies operating globally."
  },
  {
    question: "How soon can a project begin?",
    answer:
      "Timelines depend on scope and availability. The fastest next step is scheduling a consultation to align on needs, urgency, and engagement model."
  }
];

export const trustSignals = [
  { label: "Operations leadership", icon: BarChart3 },
  { label: "Retention strategy", icon: Handshake },
  { label: "Subscription systems", icon: LineChart },
  { label: "Global delivery", icon: Globe2 },
  { label: "Structured execution", icon: ShieldCheck },
  { label: "Calendly-ready funnel", icon: CalendarCheck }
];

export const engagementModels = [
  {
    title: "Diagnostic sprint",
    duration: "2-3 weeks",
    description:
      "A focused review of workflows, customer friction, KPIs, ownership, and risk areas to identify the highest-leverage next moves."
  },
  {
    title: "Implementation engagement",
    duration: "6-12 weeks",
    description:
      "Hands-on support to design, document, launch, and stabilize the operating system or retention program."
  },
  {
    title: "Strategic advisory",
    duration: "Monthly cadence",
    description:
      "Ongoing guidance for leadership teams that need structured decisions, accountability, and refinement as the business scales."
  }
];

export const operatingPrinciples = [
  "Practical systems over theoretical recommendations.",
  "Customer retention is managed across the full operating model.",
  "Teams adopt what is clear, owned, and easy to repeat.",
  "Metrics should support decisions, not create reporting theater."
];

export const experienceTimeline = [
  {
    title: "Operations and process leadership",
    description:
      "Built operating clarity across teams, workflows, documentation, and execution cadences."
  },
  {
    title: "Retention and customer lifecycle",
    description:
      "Designed customer touchpoints, escalation logic, loyalty motions, and churn-prevention workflows."
  },
  {
    title: "Payments and subscription operations",
    description:
      "Improved billing processes, recurring revenue workflows, recovery paths, and payment-related customer communication."
  },
  {
    title: "Multicultural team enablement",
    description:
      "Led and supported teams across languages, time zones, and operating styles with clear communication systems."
  }
];

export const consultationSteps = [
  "Clarify the business priority and what prompted the conversation.",
  "Identify operational, retention, or subscription friction that is creating drag.",
  "Discuss the current team, tools, handoffs, and decision constraints.",
  "Agree on the most useful next step: diagnostic, implementation, advisory, or referral."
];
