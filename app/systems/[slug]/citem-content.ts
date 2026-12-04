// Approved public CİTEM copy. Screenshot slots remain empty until real assets are supplied.
export type Capability = string | [string, string];
export type Feature = { id: string; title: string; tagline: string; paragraphs: string[]; listTitle?: string; items: Capability[]; closing?: string[]; objectives?: string[]; screens: string[] };
export const overview = [
  "CİTEM is an integrated cyber intelligence workspace designed to support analysts and intelligence teams throughout the intelligence lifecycle.",
  "Its primary objective is to reduce cognitive burden, strengthen analytical reasoning, and transform fragmented information into structured, actionable intelligence.",
  "CİTEM brings together intelligence collection planning, information validation, threat monitoring, evidence management, structured analytical techniques, collaborative investigation, and intelligence reporting within a unified environment.",
  "By supporting coordination between intelligence teams and providing visibility across the intelligence production process, CİTEM aims to accelerate the delivery of timely, reliable, and evidence-based intelligence at technical, tactical, and operational levels."
];
export const features: Feature[] = [
  {
    "id": "direction",
    "title": "Intelligence Direction",
    "tagline": "Defining the purpose before beginning the investigation.",
    "paragraphs": [
      "CİTEM enables analysts to structure intelligence activities around clearly defined objectives, intelligence requirements, decision-making contexts, and operational priorities."
    ],
    "items": [
      "Intelligence questions and requirements",
      "Investigation scope and objectives",
      "Information gap management",
      "Decision-making context",
      "Intelligence profiles",
      "Priority and deadline management",
      "Collection planning and feedback"
    ],
    "screens": [
      "Intelligence Direction workspace"
    ]
  },
  {
    "id": "collection",
    "title": "Collection & Validation",
    "tagline": "Transforming collected information into reliable analytical material.",
    "paragraphs": [
      "CİTEM provides a structured environment for collecting, organizing, reviewing, and validating intelligence material while preserving its original context and provenance."
    ],
    "items": [
      "Intelligence collection management",
      "Source library and integrated PDF reader",
      "Source annotations and research notes",
      "Source reliability assessment (A–F)",
      "Information credibility assessment (1–6)",
      "Source claim and assertion management",
      "Reporting lineage and source independence",
      "Evidence management and validation"
    ],
    "screens": [
      "Collection Planning",
      "Source Reader and validation"
    ]
  },
  {
    "id": "structured-analysis",
    "title": "Structured Analytical Techniques",
    "tagline": "Reducing cognitive bias and strengthening analytical reasoning.",
    "paragraphs": [
      "CİTEM incorporates structured analytical techniques to help analysts challenge assumptions, explore alternative explanations, evaluate information quality, and develop defensible intelligence judgments under conditions of uncertainty."
    ],
    "listTitle": "Supported analytical methodologies include",
    "items": [
      [
        "Structured Brainstorming",
        "Systematic generation and organization of alternative ideas and explanations."
      ],
      [
        "Key Assumptions Check",
        "Identification and evaluation of assumptions underlying analytical assessments."
      ],
      [
        "Quality of Information Check",
        "Assessment of information quality, reliability, credibility, and limitations."
      ],
      [
        "Analysis of Competing Hypotheses",
        "Evaluation of competing explanations against available evidence."
      ],
      [
        "Indicators & Signposts",
        "Identification and monitoring of developments that may challenge or change existing assessments."
      ],
      [
        "Analytical Judgments",
        "Documentation of conclusions, confidence levels, supporting evidence, and assessment history."
      ]
    ],
    "screens": [
      "Analysis of Competing Hypotheses matrix",
      "Analytical judgments"
    ]
  },
  {
    "id": "fusion",
    "title": "Investigation Fusion Workspace",
    "tagline": "Connecting fragmented intelligence into a coherent analytical picture.",
    "paragraphs": [
      "The Fusion Workspace consolidates intelligence material within a unified investigative environment, allowing analysts to examine relationships between sources, evidence, technical entities, analytical observations, and geographical context."
    ],
    "items": [
      "Unified intelligence inventory",
      "Interactive knowledge graph",
      "Geographical visualization",
      "Source and evidence relationships",
      "Country-based analytical context",
      "Information provenance and traceability",
      "Analysis Canvas",
      "Cross-module intelligence exploration"
    ],
    "screens": [
      "Fusion Knowledge Graph",
      "Fusion World Map",
      "Analysis Canvas"
    ]
  },
  {
    "id": "threat-investigation",
    "title": "Cyber Threat Investigation",
    "tagline": "Understanding adversaries, infrastructure, capabilities, and behaviour.",
    "paragraphs": [
      "CİTEM provides dedicated investigative workspaces for examining cyber threats, reconstructing campaigns, identifying relationships, and evaluating attribution hypotheses."
    ],
    "items": [
      "Threat actor analysis",
      "Cyber campaign investigation",
      "IOC management and assessment",
      "Malware intelligence",
      "Vulnerability analysis",
      "MITRE ATT&CK mapping",
      "Malicious infrastructure analysis",
      "Attack timeline reconstruction",
      "Campaign reconstruction",
      "Attribution assessment",
      "Technical entity relationship mapping"
    ],
    "screens": [
      "IOC Workbench",
      "MITRE ATT&CK mapping",
      "Attribution Analysis"
    ]
  },
  {
    "id": "global-techint",
    "title": "Global Technical Intelligence",
    "tagline": "Understanding the evolving technical threat landscape.",
    "paragraphs": [
      "Through its integration with the BAYKUSH Intelligence Node, CİTEM is designed to provide analysts with structured technical intelligence derived from multiple open intelligence sources.",
      "The Global Technical Intelligence environment supports the examination of vulnerability developments, exploitation-related information, malware reporting, malicious infrastructure observations, and changes in source-derived measurements."
    ],
    "items": [
      "Global technical intelligence visualization",
      "Vulnerability and exploitation monitoring",
      "Malware and IOC discovery",
      "Intelligence source monitoring",
      "Historical measurement analysis",
      "Source coverage and data freshness",
      "Intelligence provenance",
      "Investigation-oriented technical intelligence discovery"
    ],
    "closing": [
      "CİTEM distinguishes observed data, reporting activity, and analytical conclusions to prevent misleading interpretations of the threat landscape."
    ],
    "screens": [
      "Global Technical Intelligence dashboard"
    ]
  },
  {
    "id": "ai",
    "title": "AI-Assisted Intelligence",
    "tagline": "Artificial intelligence assists. The analyst judges.",
    "paragraphs": [
      "CİTEM integrates AI-assisted research and analytical capabilities to reduce repetitive cognitive tasks while maintaining human oversight and source traceability."
    ],
    "items": [
      "AI Processing Copilot",
      "Document and source analysis",
      "Source-grounded question answering",
      "Structured intelligence extraction",
      "Indicator extraction",
      "Investigation memory",
      "Retrieval-Augmented Generation (RAG)",
      "Source-linked analytical assistance",
      "Bring Your Own Key (BYOK)",
      "Analyst-controlled approval workflows"
    ],
    "closing": [
      "AI-generated outputs are treated as provisional analytical material rather than verified intelligence. Final judgments and assessments remain the responsibility of the analyst."
    ],
    "screens": [
      "AI Processing Copilot"
    ]
  },
  {
    "id": "products",
    "title": "Intelligence Products",
    "tagline": "Transforming analytical findings into decision-support intelligence.",
    "paragraphs": [
      "CİTEM supports the production of structured intelligence reports by connecting analytical findings with their supporting evidence, source material, and assessment history."
    ],
    "items": [
      "Integrated intelligence report editor",
      "Evidence and investigation record integration",
      "Assessment version management",
      "Report provenance and traceability",
      "Publication and supersession workflows",
      "PDF, Markdown, and HTML exports"
    ],
    "closing": [
      "The broader intelligence production architecture aims to support:"
    ],
    "objectives": [
      "Current Intelligence",
      "Rapid Intelligence",
      "Periodic Intelligence"
    ],
    "screens": [
      "Intelligence Product Editor",
      "Exported PDF report"
    ]
  }
];
