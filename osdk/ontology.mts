import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objThreatActor = defineObject({
  apiName: "ThreatActor",
  displayName: "Threat Actor",
  pluralDisplayName: "Threat Actors",
  description: "A cybercriminal entity tracked by the malak platform, with risk scoring and attribution metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    alias: str(),
    riskScore: dbl(),
    attributionConfidence: dbl(),
    firstSeen: ts(),
    isActive: bool(),
    loopId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMalaknote = defineObject({
  apiName: "Malaknote",
  displayName: "Malaknote",
  pluralDisplayName: "Malaknotes",
  description: "A public disclosure document produced from OSINT analysis of a threat actor, published to GitHub as structured markdown.",
  primaryKeyPropertyApiName: "noteId",
  titlePropertyApiName: "noteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    noteId: str(),
    title: str(),
    publishedAt: ts(),
    isPublished: bool(),
    wordCount: int(),
    entityId: str(),
    sourceId: str(),
    gateId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOsintSource = defineObject({
  apiName: "OsintSource",
  displayName: "OSINT Source",
  pluralDisplayName: "OSINT Sources",
  description: "An open-source intelligence source verified and tracked for reliability and provenance.",
  primaryKeyPropertyApiName: "sourceId",
  titlePropertyApiName: "sourceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sourceId: str(),
    sourceUrl: str(),
    reliabilityRating: dbl(),
    isVerified: bool(),
    lastChecked: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInferenceLoop = defineObject({
  apiName: "InferenceLoop",
  displayName: "Inference Loop",
  pluralDisplayName: "Inference Loops",
  description: "An active inference investigation cycle that iterates over evidence to refine threat actor profiles.",
  primaryKeyPropertyApiName: "loopId",
  titlePropertyApiName: "loopId",
  implementsInterfaces: interfaceMapping,
  properties: {
    loopId: str(),
    iterationCount: int(),
    status: str(),
    startedAt: ts(),
    isAutomated: bool(),
    componentId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEdgeRefusalGate = defineObject({
  apiName: "EdgeRefusalGate",
  displayName: "Edge Refusal Gate",
  pluralDisplayName: "Edge Refusal Gates",
  description: "A governance gate at the edge tier that enforces egress and execution policies before actions proceed.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateType: str(),
    isEnforced: bool(),
    lastTriggeredAt: ts(),
    refusalCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMalakComponent = defineObject({
  apiName: "MalakComponent",
  displayName: "Malak Component",
  pluralDisplayName: "Malak Components",
  description: "A deployable software component (WASM module, MCP component, or SvelteKit app) within the malak platform.",
  primaryKeyPropertyApiName: "componentId",
  titlePropertyApiName: "componentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    componentId: str(),
    componentName: str(),
    buildStatus: str(),
    lastBuiltAt: ts(),
    isDeployed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorMalaknotes = defineLink({
  apiName: "actorMalaknotes",
  one: {
    object: objThreatActor,
    metadata: {
      apiName: "actorMalaknotes",
      displayName: "actorMalaknotes",
      pluralDisplayName: "actorMalaknotes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMalaknote,
    metadata: {
      apiName: "subjectActor",
      displayName: "subjectActor",
      pluralDisplayName: "subjectActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceEvidence = defineLink({
  apiName: "sourceEvidence",
  one: {
    object: objOsintSource,
    metadata: {
      apiName: "sourceEvidence",
      displayName: "sourceEvidence",
      pluralDisplayName: "sourceEvidence",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMalaknote,
    metadata: {
      apiName: "citedSource",
      displayName: "citedSource",
      pluralDisplayName: "citedSource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sourceId",
});

export const linkLoopInvestigates = defineLink({
  apiName: "loopInvestigates",
  one: {
    object: objInferenceLoop,
    metadata: {
      apiName: "loopInvestigates",
      displayName: "loopInvestigates",
      pluralDisplayName: "loopInvestigates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThreatActor,
    metadata: {
      apiName: "investigatedActor",
      displayName: "investigatedActor",
      pluralDisplayName: "investigatedActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "loopId",
});

export const linkGateGuardsAction = defineLink({
  apiName: "gateGuardsAction",
  one: {
    object: objEdgeRefusalGate,
    metadata: {
      apiName: "gateGuardsAction",
      displayName: "gateGuardsAction",
      pluralDisplayName: "gateGuardsAction",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMalaknote,
    metadata: {
      apiName: "guardedArtifact",
      displayName: "guardedArtifact",
      pluralDisplayName: "guardedArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const linkComponentHostsLoop = defineLink({
  apiName: "componentHostsLoop",
  one: {
    object: objMalakComponent,
    metadata: {
      apiName: "componentHostsLoop",
      displayName: "componentHostsLoop",
      pluralDisplayName: "componentHostsLoop",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInferenceLoop,
    metadata: {
      apiName: "hostedLoop",
      displayName: "hostedLoop",
      pluralDisplayName: "hostedLoop",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "componentId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "malakThreatIntelToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "malakThreatIntelGovernedRecords",
      displayName: "malakThreatIntelGovernedRecords",
      pluralDisplayName: "malakThreatIntelGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThreatActor,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "malakThreatIntelToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "malakThreatIntelDomainItems",
      displayName: "malakThreatIntelDomainItems",
      pluralDisplayName: "malakThreatIntelDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThreatActor,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPublishMalaknote = defineCreateObjectAction({
  objectType: objMalaknote,
  apiName: "publish-malaknote",
  displayName: "Publish Malaknote",
  description: "Publishes a validated malaknote to the public GitHub repository as structured markdown.",
  status: "active",
  parameterConfiguration: {
    noteId: reqStr(),
    title: reqStr(),
    publishedAt: reqTs(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateThreatActorRisk = defineCreateObjectAction({
  objectType: objThreatActor,
  apiName: "update-threat-actor-risk",
  displayName: "Update Threat Actor Risk",
  description: "Recalculates and updates the composite risk score for a threat actor based on latest evidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    alias: reqStr(),
    riskScore: reqDbl(),
    attributionConfidence: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyOsintSource = defineCreateObjectAction({
  objectType: objOsintSource,
  apiName: "verify-osint-source",
  displayName: "Verify OSINT Source",
  description: "Runs verification checks on an OSINT source and updates its reliability rating.",
  status: "active",
  parameterConfiguration: {
    sourceId: reqStr(),
    sourceUrl: reqStr(),
    reliabilityRating: reqDbl(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceInferenceLoop = defineCreateObjectAction({
  objectType: objInferenceLoop,
  apiName: "advance-inference-loop",
  displayName: "Advance Inference Loop",
  description: "Advances the inference loop to the next iteration, incorporating new evidence findings.",
  status: "active",
  parameterConfiguration: {
    loopId: reqStr(),
    iterationCount: reqInt(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateEdgeRefusalGate = defineCreateObjectAction({
  objectType: objEdgeRefusalGate,
  apiName: "activate-edge-refusal-gate",
  displayName: "Activate Edge Refusal Gate",
  description: "Activates or re-enables an edge refusal gate to enforce egress and execution policies.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateType: reqStr(),
    isEnforced: reqBool(),
    lastTriggeredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployMalakComponent = defineCreateObjectAction({
  objectType: objMalakComponent,
  apiName: "deploy-malak-component",
  displayName: "Deploy Malak Component",
  description: "Triggers deployment of a built malak component to its target environment.",
  status: "active",
  parameterConfiguration: {
    componentId: reqStr(),
    componentName: reqStr(),
    buildStatus: reqStr(),
    lastBuiltAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
