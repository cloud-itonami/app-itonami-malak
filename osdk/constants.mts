export const REPO_FULL_NAME = "cloud-itonami/app-itonami-malak" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-malak-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.malakthreatintel" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMalak" as const;
export const ONTOLOGY_DISPLAY_NAME = "Malak Threat Intelligence Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking, analyzing, and publishing structured cybercriminal threat actor profiles as public malaknotes within the Malak disclosure platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/malak-threat-intel-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Malaknote": "entityId",
  "ThreatActor": "entityId",
  "OsintSource": "entityId",
  "EdgeRefusalGate": "entityId",
  "InferenceLoop": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-malaknote": {
    "objectType": "Malaknote",
    "primaryKey": "entityId"
  },
  "update-threat-actor-risk": {
    "objectType": "ThreatActor",
    "primaryKey": "entityId"
  },
  "verify-osint-source": {
    "objectType": "OsintSource",
    "primaryKey": "entityId"
  },
  "activate-edge-refusal-gate": {
    "objectType": "EdgeRefusalGate",
    "primaryKey": "entityId"
  },
  "advance-inference-loop": {
    "objectType": "InferenceLoop",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
