export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2660" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-266-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitymedicaldevicemanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2660" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Medical Device Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 2660 covering design-control, robot-assisted production, inspection, and device-release governance for community medical device manufacturing." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-medical-device-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DesignSpecification": "entityId",
  "ProductionMission": "entityId",
  "InspectionRecord": "entityId",
  "DeviceBatch": "entityId",
  "GovernorDecision": "entityId",
  "OperatorIdentity": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-device-batch-release": {
    "objectType": "DeviceBatch",
    "primaryKey": "entityId"
  },
  "initiate-production-mission": {
    "objectType": "ProductionMission",
    "primaryKey": "entityId"
  },
  "record-inspection-outcome": {
    "objectType": "InspectionRecord",
    "primaryKey": "entityId"
  },
  "escalate-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "update-design-specification": {
    "objectType": "DesignSpecification",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
