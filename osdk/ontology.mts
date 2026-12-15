import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-malak under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMalaknote = defineObject({
  apiName: "Malaknote",
  displayName: "Malaknote",
  pluralDisplayName: "Malaknotes",
  description: "A public disclosure document produced from OSINT analysis of a cybercriminal threat actor, published as structured markdown.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    classification: str(),
    publishedAt: ts(),
    isPublic: bool(),
    sourceCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThreatActor = defineObject({
  apiName: "ThreatActor",
  displayName: "Threat Actor",
  pluralDisplayName: "Threat Actors",
  description: "A cybercriminal entity or group profiled through open-source intelligence analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    alias: str(),
    riskScore: dbl(),
    firstObservedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOsintSource = defineObject({
  apiName: "OsintSource",
  displayName: "OSINT Source",
  pluralDisplayName: "OSINT Sources",
  description: "An open-source intelligence source used in the analysis pipeline to build threat actor profiles.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    sourceType: str(),
    retrievedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEdgeRefusalGate = defineObject({
  apiName: "EdgeRefusalGate",
  displayName: "Edge Refusal Gate",
  pluralDisplayName: "Edge Refusal Gates",
  description: "A Cloudflare Worker edge function that enforces access control and refusal policies on the Malak platform facade.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateName: str(),
    isActive: bool(),
    refusalCount: int(),
    lastTriggeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInferenceLoop = defineObject({
  apiName: "InferenceLoop",
  displayName: "Inference Loop",
  pluralDisplayName: "Inference Loops",
  description: "An active inference investigation cycle that iteratively refines threat actor profiles through hypothesis testing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hypothesis: str(),
    iterationCount: int(),
    confidence: dbl(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMalaknoteProfilesActor = defineLink({
  apiName: "malaknoteProfilesActor",
  one: {
    object: objMalaknote,
    metadata: {
      apiName: "malaknotes",
      displayName: "malaknotes",
      pluralDisplayName: "malaknotes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThreatActor,
    metadata: {
      apiName: "profiledActor",
      displayName: "profiledActor",
      pluralDisplayName: "profiledActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMalaknoteCitesSource = defineLink({
  apiName: "malaknoteCitesSource",
  one: {
    object: objMalaknote,
    metadata: {
      apiName: "malaknotesViaMalaknoteCitesSource",
      displayName: "malaknotesViaMalaknoteCitesSource",
      pluralDisplayName: "malaknotesViaMalaknoteCitesSource",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOsintSource,
    metadata: {
      apiName: "citedSource",
      displayName: "citedSource",
      pluralDisplayName: "citedSource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInferenceLoopInvestigatesActor = defineLink({
  apiName: "inferenceLoopInvestigatesActor",
  one: {
    object: objInferenceLoop,
    metadata: {
      apiName: "inferenceLoops",
      displayName: "inferenceLoops",
      pluralDisplayName: "inferenceLoops",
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
  manyForeignKeyProperty: "entityId",
});

export const linkEdgeGateGuardsMalaknote = defineLink({
  apiName: "edgeGateGuardsMalaknote",
  one: {
    object: objEdgeRefusalGate,
    metadata: {
      apiName: "refusalGates",
      displayName: "refusalGates",
      pluralDisplayName: "refusalGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMalaknote,
    metadata: {
      apiName: "guardedMalaknote",
      displayName: "guardedMalaknote",
      pluralDisplayName: "guardedMalaknote",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOsintSourceFeedsInference = defineLink({
  apiName: "osintSourceFeedsInference",
  one: {
    object: objOsintSource,
    metadata: {
      apiName: "osintSources",
      displayName: "osintSources",
      pluralDisplayName: "osintSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInferenceLoop,
    metadata: {
      apiName: "feedingInference",
      displayName: "feedingInference",
      pluralDisplayName: "feedingInference",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishMalaknote = defineCreateObjectAction({
  objectType: objMalaknote,
  apiName: "publish-malaknote",
  displayName: "Publish Malaknote",
  description: "Publishes a completed malaknote to the public GitHub repository as structured markdown.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    classification: reqStr(),
    publishedAt: reqTs(),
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
  displayName: "Update Threat Actor Risk Score",
  description: "Recalculates and updates the risk score for a threat actor based on new intelligence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    alias: reqStr(),
    riskScore: reqDbl(),
    firstObservedAt: reqTs(),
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
  description: "Marks an OSINT source as independently verified after cross-referencing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    sourceType: reqStr(),
    retrievedAt: reqTs(),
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
  description: "Enables a Cloudflare Worker edge refusal gate to enforce access policies.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateName: reqStr(),
    isActive: reqBool(),
    refusalCount: reqInt(),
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
  description: "Executes the next iteration of the active inference investigation cycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hypothesis: reqStr(),
    iterationCount: reqInt(),
    confidence: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
