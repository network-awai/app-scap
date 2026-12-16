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

export const objCveRecord = defineObject({
  apiName: "CveRecord",
  displayName: "CVE Record",
  pluralDisplayName: "CVE Records",
  description: "A Common Vulnerabilities and Exposures entry tracked within the SCAP pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cveId: str(),
    severityScore: dbl(),
    isDeprecated: bool(),
    publishedAt: ts(),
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

export const objOvalDefinition = defineObject({
  apiName: "OvalDefinition",
  displayName: "OVAL Definition",
  pluralDisplayName: "OVAL Definitions",
  description: "An OVAL (Open Vulnerability and Assessment Language) definition used to detect system state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    definitionId: str(),
    ovalFamily: str(),
    statusLabel: str(),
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

export const objScapDataSource = defineObject({
  apiName: "ScapDataSource",
  displayName: "SCAP Data Source",
  pluralDisplayName: "SCAP Data Sources",
  description: "A registered data source providing SCAP content feeds or vulnerability databases.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    lastSyncedAt: ts(),
    syncIntervalSeconds: int(),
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

export const objScapScanResult = defineObject({
  apiName: "ScapScanResult",
  displayName: "SCAP Scan Result",
  pluralDisplayName: "SCAP Scan Results",
  description: "The outcome of a SCAP compliance or vulnerability scan execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scanStatus: str(),
    findingsCount: int(),
    completedAt: ts(),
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

export const objWorkerNode = defineObject({
  apiName: "WorkerNode",
  displayName: "Worker Node",
  pluralDisplayName: "Worker Nodes",
  description: "A compute node provisioned to execute SCAP scans and content processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hostname: str(),
    isHealthy: bool(),
    capacityGb: int(),
    provisionedAt: ts(),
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

export const objScapContent = defineObject({
  apiName: "ScapContent",
  displayName: "SCAP Content Artifact",
  pluralDisplayName: "SCAP Content Artifacts",
  description: "A versioned SCAP content artifact (XCCDF, OVAL, or CPE bundle) published to the registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contentDigest: str(),
    contentFormat: str(),
    isPublished: bool(),
    publishedAt: ts(),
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

export const linkCveRecordHasOvalDefinition = defineLink({
  apiName: "cveRecordHasOvalDefinition",
  one: {
    object: objCveRecord,
    metadata: {
      apiName: "ovalDefinitions",
      displayName: "ovalDefinitions",
      pluralDisplayName: "ovalDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOvalDefinition,
    metadata: {
      apiName: "cveRecord",
      displayName: "cveRecord",
      pluralDisplayName: "cveRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScapDataSourceProducesScanResult = defineLink({
  apiName: "scapDataSourceProducesScanResult",
  one: {
    object: objScapDataSource,
    metadata: {
      apiName: "scanResults",
      displayName: "scanResults",
      pluralDisplayName: "scanResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScapScanResult,
    metadata: {
      apiName: "scapDataSource",
      displayName: "scapDataSource",
      pluralDisplayName: "scapDataSource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkerNodeExecutesScanResult = defineLink({
  apiName: "workerNodeExecutesScanResult",
  one: {
    object: objWorkerNode,
    metadata: {
      apiName: "scanResults",
      displayName: "scanResults",
      pluralDisplayName: "scanResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScapScanResult,
    metadata: {
      apiName: "workerNode",
      displayName: "workerNode",
      pluralDisplayName: "workerNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScapContentReferencesOvalDefinition = defineLink({
  apiName: "scapContentReferencesOvalDefinition",
  one: {
    object: objScapContent,
    metadata: {
      apiName: "ovalDefinitions",
      displayName: "ovalDefinitions",
      pluralDisplayName: "ovalDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOvalDefinition,
    metadata: {
      apiName: "scapContent",
      displayName: "scapContent",
      pluralDisplayName: "scapContent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScapDataSourceFeedsScapContent = defineLink({
  apiName: "scapDataSourceFeedsScapContent",
  one: {
    object: objScapDataSource,
    metadata: {
      apiName: "scapContents",
      displayName: "scapContents",
      pluralDisplayName: "scapContents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScapContent,
    metadata: {
      apiName: "scapDataSource",
      displayName: "scapDataSource",
      pluralDisplayName: "scapDataSource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "scapSecurityContentToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "scapSecurityContentGovernedRecords",
      displayName: "scapSecurityContentGovernedRecords",
      pluralDisplayName: "scapSecurityContentGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCveRecord,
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
  apiName: "scapSecurityContentToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "scapSecurityContentDomainItems",
      displayName: "scapSecurityContentDomainItems",
      pluralDisplayName: "scapSecurityContentDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCveRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterScapDataSource = defineCreateObjectAction({
  objectType: objScapDataSource,
  apiName: "register-scap-data-source",
  displayName: "Register SCAP Data Source",
  description: "Register a new SCAP data source with egress policy and sync configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    lastSyncedAt: reqTs(),
    syncIntervalSeconds: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteScan = defineCreateObjectAction({
  objectType: objScapScanResult,
  apiName: "execute-scan",
  displayName: "Execute Scan",
  description: "Trigger a SCAP scan execution against a target using the specified execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scanStatus: reqStr(),
    findingsCount: reqInt(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProvisionWorkerNode = defineCreateObjectAction({
  objectType: objWorkerNode,
  apiName: "provision-worker-node",
  displayName: "Provision Worker Node",
  description: "Provision a new worker node for scan execution with specified capacity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hostname: reqStr(),
    isHealthy: reqBool(),
    capacityGb: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishOvalDefinition = defineCreateObjectAction({
  objectType: objOvalDefinition,
  apiName: "publish-oval-definition",
  displayName: "Publish OVAL Definition",
  description: "Publish an OVAL definition to the registry with validation digest binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    definitionId: reqStr(),
    ovalFamily: reqStr(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyContentArtifact = defineCreateObjectAction({
  objectType: objScapContent,
  apiName: "verify-content-artifact",
  displayName: "Verify Content Artifact",
  description: "Verify the integrity and format of a SCAP content artifact against its digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contentDigest: reqStr(),
    contentFormat: reqStr(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeprecateCveRecord = defineCreateObjectAction({
  objectType: objCveRecord,
  apiName: "deprecate-cve-record",
  displayName: "Deprecate CVE Record",
  description: "Mark a CVE record as deprecated and detach active OVAL references.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cveId: reqStr(),
    severityScore: reqDbl(),
    isDeprecated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
