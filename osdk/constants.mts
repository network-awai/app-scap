export const REPO_FULL_NAME = "network-awai/app-scap" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-scap-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.scapsecuritycontent" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppScap" as const;
export const ONTOLOGY_DISPLAY_NAME = "SCAP Security Content Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for SCAP security content management covering CVE records, OVAL definitions, data sources, scan results, worker nodes, and content artifacts." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "scapSecurityContentToRepositoryAnchor",
    "fromObject": "CveRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "scapSecurityContentToCanonicalParent",
    "fromObject": "CveRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/scap-security-content-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CveRecord": "entityId",
  "OvalDefinition": "entityId",
  "ScapDataSource": "entityId",
  "ScapScanResult": "entityId",
  "WorkerNode": "entityId",
  "ScapContent": "entityId"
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
  "provision-worker-node": {
    "objectType": "WorkerNode",
    "primaryKey": "entityId"
  },
  "publish-oval-definition": {
    "objectType": "OvalDefinition",
    "primaryKey": "entityId"
  },
  "verify-content-artifact": {
    "objectType": "ScapContent",
    "primaryKey": "entityId"
  },
  "deprecate-cve-record": {
    "objectType": "CveRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
