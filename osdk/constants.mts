export const REPO_FULL_NAME = "network-awai/app-scap" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-scap-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.scapcomplianceontology" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppScap" as const;
export const ONTOLOGY_DISPLAY_NAME = "SCAP Security Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "A domain ontology for Security Content Automation Protocol (SCAP) compliance management, covering vulnerability data sources, scan execution, OVAL definitions, and security content artifacts." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/scap-compliance-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ScapDataSource": "entityId",
  "ScapScanResult": "entityId",
  "OvalDefinition": "entityId",
  "CveRecord": "entityId",
  "ScapContent": "entityId",
  "WorkerNode": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-scap-data-source": {
    "objectType": "ScapDataSource",
    "primaryKey": "entityId"
  },
  "execute-scan": {
    "objectType": "ScapScanResult",
    "primaryKey": "entityId"
  },
  "publish-oval-definition": {
    "objectType": "OvalDefinition",
    "primaryKey": "entityId"
  },
  "deprecate-cve-record": {
    "objectType": "CveRecord",
    "primaryKey": "entityId"
  },
  "verify-content-artifact": {
    "objectType": "ScapContent",
    "primaryKey": "entityId"
  },
  "provision-worker-node": {
    "objectType": "WorkerNode",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
