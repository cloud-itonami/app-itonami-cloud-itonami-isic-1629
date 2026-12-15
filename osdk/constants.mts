export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1629" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-162-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.woodcorkstrawproductsshopplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1629" as const;
export const ONTOLOGY_DISPLAY_NAME = "Wood Cork Straw Products Shop Plant Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 1629 — manufacture of other products of wood, cork, straw and plaiting materials — covering production batches, equipment maintenance, safety concerns, and outbound shipment co" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/wood-cork-straw-products-shop-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "ManufacturingEquipment": "equipmentId",
  "SafetyConcern": "concernId",
  "ShipmentOrder": "orderId",
  "OperatorSession": "sessionId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "ManufacturingEquipment",
    "primaryKey": "equipmentId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "dispatch-shipment-order": {
    "objectType": "ShipmentOrder",
    "primaryKey": "orderId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "start-operator-session": {
    "objectType": "OperatorSession",
    "primaryKey": "sessionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
