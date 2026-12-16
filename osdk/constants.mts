export const REPO_FULL_NAME = "cloud-itonami/app-itonami-malak" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-malak-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.malakthreatintel" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMalak" as const;
export const ONTOLOGY_DISPLAY_NAME = "Malak Threat Intelligence Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for tracking, analyzing, and publishing structured cybercriminal threat actor profiles as public malaknotes via OSINT intelligence loops." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "malakThreatIntelToRepositoryAnchor",
    "fromObject": "ThreatActor",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "malakThreatIntelToCanonicalParent",
    "fromObject": "ThreatActor",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 7 as const;
export const SDK_PACKAGE_NAME = "@itonami/malak-threat-intel-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ThreatActor": "entityId",
  "Malaknote": "noteId",
  "OsintSource": "sourceId",
  "InferenceLoop": "loopId",
  "EdgeRefusalGate": "gateId",
  "MalakComponent": "componentId"
} as const;
export const ACTION_BINDINGS = {
  "publish-malaknote": {
    "objectType": "Malaknote",
    "primaryKey": "noteId"
  },
  "update-threat-actor-risk": {
    "objectType": "ThreatActor",
    "primaryKey": "entityId"
  },
  "verify-osint-source": {
    "objectType": "OsintSource",
    "primaryKey": "sourceId"
  },
  "advance-inference-loop": {
    "objectType": "InferenceLoop",
    "primaryKey": "loopId"
  },
  "activate-edge-refusal-gate": {
    "objectType": "EdgeRefusalGate",
    "primaryKey": "gateId"
  },
  "deploy-malak-component": {
    "objectType": "MalakComponent",
    "primaryKey": "componentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
