type Section = { id: string; title: string; paragraphs: string[]; items?: string[]; groups?: { title: string; items: string[] }[]; closing?: string };
export const sections: Section[] = [
  {
    "id": "collection",
    "title": "Intelligence Collection",
    "paragraphs": [
      "The Node is designed to continuously acquire structured intelligence from approved sources covering vulnerabilities, exploitation-related information, malware, malicious infrastructure, security advisories, and Internet routing activity."
    ],
    "items": [
      "Automated and scheduled intelligence collection",
      "Multi-source data integration",
      "Incremental synchronization",
      "Historical data acquisition and recovery",
      "Collection checkpoint management",
      "Source health and freshness monitoring",
      "Source-specific data normalization"
    ]
  },
  {
    "id": "sources",
    "title": "Intelligence Sources",
    "paragraphs": [
      "The Node's documented source integrations cover several intelligence domains:"
    ],
    "groups": [
      {
        "title": "Vulnerability & Exploitation Intelligence",
        "items": [
          "CISA Known Exploited Vulnerabilities",
          "National Vulnerability Database",
          "FIRST EPSS",
          "GitHub Security Advisories",
          "JVN iPedia"
        ]
      },
      {
        "title": "Malware & Infrastructure Intelligence",
        "items": [
          "ThreatFox",
          "MalwareBazaar",
          "Feodo Tracker",
          "SSL Blacklist"
        ]
      },
      {
        "title": "Threat Knowledge & Security Advisories",
        "items": [
          "MITRE ATT&CK",
          "CISA ICS Advisories",
          "CERT-EU",
          "Siemens ProductCERT"
        ]
      },
      {
        "title": "Internet Infrastructure Telemetry",
        "items": [
          "RIPE RIS Live",
          "RIPE MRT historical data recovery"
        ]
      }
    ],
    "closing": "Source activation and availability depend on deployment configuration, access requirements, and admission policies."
  },
  {
    "id": "provenance",
    "title": "Data Preservation & Provenance",
    "paragraphs": [
      "The Node preserves original source records and transforms them into normalized, traceable intelligence records without losing their original meaning.",
      "Its architecture maintains historical revisions, source identities, observation timestamps, acquisition history, and data lineage, allowing analysts to trace derived information back to its originating evidence."
    ]
  },
  {
    "id": "measurements",
    "title": "Historical Intelligence & Technical Measurements",
    "paragraphs": [
      "The Node provides coverage-aware historical measurements designed to support the examination of changes across the technical intelligence landscape."
    ],
    "items": [
      "Historical entity activity",
      "Time-series measurements",
      "Source-derived activity trends",
      "Coverage and data availability assessment",
      "Historical revision tracking",
      "Evidence-backed measurement projections"
    ],
    "closing": "Historical recovery and live collection coverage remain explicitly distinguished."
  },
  {
    "id": "discovery",
    "title": "Intelligence Discovery & Convergence",
    "paragraphs": [
      "The Node supports the discovery of technical relationships and emerging developments through deterministic, multi-source intelligence projections."
    ],
    "items": [
      "Cross-source entity correlation",
      "Multi-origin convergence",
      "Emerging entity discovery",
      "Activity and composition changes",
      "Evidence lineage exploration",
      "Geographical and routing context"
    ],
    "closing": "These capabilities are intended to assist analytical discovery, not to generate automated attribution or unsupported threat judgments."
  },
  {
    "id": "integration",
    "title": "Integration with the BAYKUSH Ecosystem",
    "paragraphs": [
      "The Node provides versioned, authenticated API access to intelligence data and technical measurements.",
      "CİTEM consumes these capabilities through its Global Technical Intelligence environment, while future integration with ANLAK aims to extend the infrastructure toward open-source and strategic intelligence.",
      "Public intelligence infrastructure remains separate from private analyst investigations and assessments."
    ]
  },
  {
    "id": "architecture",
    "title": "Operational Architecture",
    "paragraphs": [
      "The Node incorporates independent collection, normalization, measurement, discovery, and recovery services supported by PostgreSQL and a containerized, provider-independent deployment architecture.",
      "Its operational design includes scoped authentication, durable collection state, backup and recovery mechanisms, and explicit failure reporting."
    ]
  },
  {
    "id": "integrity",
    "title": "Intelligence Integrity",
    "paragraphs": [
      "The Node is built upon a fundamental distinction between collected data and analytical judgment."
    ],
    "items": [
      "Unknown is not zero.",
      "No coverage is not no activity.",
      "Reporting volume is not attack volume.",
      "Correlation is not causation.",
      "Infrastructure location is not attacker origin.",
      "Every derived value must remain traceable to its source."
    ],
    "closing": "The Node preserves and organizes intelligence material. Analytical interpretation remains the responsibility of the analyst."
  },
  {
    "id": "development",
    "title": "Development Status",
    "paragraphs": [
      "BAYKUSH Intelligence Node is an active infrastructure research and development project. Production hardening, operational acceptance, source expansion, and future strategic intelligence integrations remain areas of ongoing development."
    ]
  }
];
