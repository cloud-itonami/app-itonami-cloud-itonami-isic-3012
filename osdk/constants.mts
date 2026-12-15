export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3012" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-301-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.boatbuildingplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3012" as const;
export const ONTOLOGY_DISPLAY_NAME = "Pleasure & Sporting Boat Building Plant Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC 3012 pleasure and sporting boat building plant operations, covering production batches, hull-molding through water-test lines, safety concerns, and outbound shipment coordination." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/boat-building-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "ManufacturingLine": "lineId",
  "SafetyConcern": "concernId",
  "ShipmentOrder": "shipmentId",
  "WaterTestRecord": "testId",
  "OperatorSession": "sessionId"
} as const;
export const ACTION_BINDINGS = {
  "open-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "dispatch-shipment-order": {
    "objectType": "ShipmentOrder",
    "primaryKey": "shipmentId"
  },
  "record-water-test-result": {
    "objectType": "WaterTestRecord",
    "primaryKey": "testId"
  },
  "start-operator-session": {
    "objectType": "OperatorSession",
    "primaryKey": "sessionId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
