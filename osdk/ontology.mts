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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2660 under ADR-2608130100 and ADR-0093.",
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

export const objDesignSpecification = defineObject({
  apiName: "DesignSpecification",
  displayName: "Design Specification",
  pluralDisplayName: "Design Specifications",
  description: "A controlled design record for a medical device product, capturing engineering intent, safety classification, and regulatory requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productCode: str(),
    safetyClassification: str(),
    designRevision: str(),
    isSafetyCritical: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionMission = defineObject({
  apiName: "ProductionMission",
  displayName: "Production Mission",
  pluralDisplayName: "Production Missions",
  description: "A robot-executed production or inspection mission assigned to a manufacturing cell, tracking batch scope and execution state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    missionType: str(),
    batchSize: int(),
    robotCellId: str(),
    executionStatus: str(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionRecord = defineObject({
  apiName: "InspectionRecord",
  displayName: "Inspection Record",
  pluralDisplayName: "Inspection Records",
  description: "A quality inspection outcome for a device batch, capturing pass/fail results and measurement data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionType: str(),
    passRate: dbl(),
    defectCount: int(),
    inspectionTimestamp: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeviceBatch = defineObject({
  apiName: "DeviceBatch",
  displayName: "Device Batch",
  pluralDisplayName: "Device Batchs",
  description: "A traceable batch of manufactured medical devices linked to design specifications and production missions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    quantity: int(),
    releaseStatus: str(),
    manufacturedAt: ts(),
    isReleased: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An approval or rejection decision issued by the Medical Device Governor for a gated action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    governorLevel: str(),
    requiresHumanSignoff: bool(),
    decidedAt: ts(),
    rationale: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorIdentity = defineObject({
  apiName: "OperatorIdentity",
  displayName: "Operator Identity",
  pluralDisplayName: "Operator Identitys",
  description: "A qualified operator record with credentials, certifications, and authorization scope for governing manufacturing actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    certificationLevel: str(),
    authorizationScope: str(),
    isActive: bool(),
    certifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDesignSpecificationGovernsDeviceBatch = defineLink({
  apiName: "designSpecificationGovernsDeviceBatch",
  one: {
    object: objDesignSpecification,
    metadata: {
      apiName: "deviceBatches",
      displayName: "deviceBatches",
      pluralDisplayName: "deviceBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeviceBatch,
    metadata: {
      apiName: "governingSpecification",
      displayName: "governingSpecification",
      pluralDisplayName: "governingSpecification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductionMissionProducesDeviceBatch = defineLink({
  apiName: "productionMissionProducesDeviceBatch",
  one: {
    object: objProductionMission,
    metadata: {
      apiName: "deviceBatches",
      displayName: "deviceBatches",
      pluralDisplayName: "deviceBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeviceBatch,
    metadata: {
      apiName: "producingMission",
      displayName: "producingMission",
      pluralDisplayName: "producingMission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInspectionRecordVerifiesDeviceBatch = defineLink({
  apiName: "inspectionRecordVerifiesDeviceBatch",
  one: {
    object: objInspectionRecord,
    metadata: {
      apiName: "deviceBatches",
      displayName: "deviceBatches",
      pluralDisplayName: "deviceBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeviceBatch,
    metadata: {
      apiName: "verifiedByInspection",
      displayName: "verifiedByInspection",
      pluralDisplayName: "verifiedByInspection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionGatesProductionMission = defineLink({
  apiName: "governorDecisionGatesProductionMission",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "productionMissions",
      displayName: "productionMissions",
      pluralDisplayName: "productionMissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionMission,
    metadata: {
      apiName: "gatingDecision",
      displayName: "gatingDecision",
      pluralDisplayName: "gatingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorIdentityAuthorizesGovernorDecision = defineLink({
  apiName: "operatorIdentityAuthorizesGovernorDecision",
  one: {
    object: objOperatorIdentity,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "authorizingOperator",
      displayName: "authorizingOperator",
      pluralDisplayName: "authorizingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveDeviceBatchRelease = defineCreateObjectAction({
  objectType: objDeviceBatch,
  apiName: "approve-device-batch-release",
  displayName: "Approve Device Batch Release",
  description: "Approve a device batch for market release. Requires human sign-off if the batch has not passed verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    quantity: reqInt(),
    releaseStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateProductionMission = defineCreateObjectAction({
  objectType: objProductionMission,
  apiName: "initiate-production-mission",
  displayName: "Initiate Production Mission",
  description: "Queue a new production or inspection mission for robot execution on a designated robotic cell.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    missionType: reqStr(),
    batchSize: reqInt(),
    robotCellId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordInspectionOutcome = defineCreateObjectAction({
  objectType: objInspectionRecord,
  apiName: "record-inspection-outcome",
  displayName: "Record Inspection Outcome",
  description: "Log the results of a quality inspection including pass rate, defect count, and verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionType: reqStr(),
    passRate: reqDbl(),
    defectCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "escalate-governor-decision",
  displayName: "Escalate Governor Decision",
  description: "Escalate a governor decision to a higher authority level when automated gating is insufficient.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    governorLevel: reqStr(),
    requiresHumanSignoff: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateDesignSpecification = defineCreateObjectAction({
  objectType: objDesignSpecification,
  apiName: "update-design-specification",
  displayName: "Update Design Specification",
  description: "Revise a design specification. Safety-critical changes require governor approval before taking effect.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productCode: reqStr(),
    safetyClassification: reqStr(),
    designRevision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
