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
  description: "Common governed interface for network-awai/app-scap under ADR-2608130100 and ADR-0093.",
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

export const objScapDataSource = defineObject({
  apiName: "ScapDataSource",
  displayName: "SCAP Data Source",
  pluralDisplayName: "SCAP Data Sources",
  description: "A registered data source providing security content such as CVE feeds, OVAL definitions, or vendor advisories.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceName: str(),
    sourceUrl: str(),
    protocolVersion: str(),
    isActive: bool(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScapScanResult = defineObject({
  apiName: "ScapScanResult",
  displayName: "SCAP Scan Result",
  pluralDisplayName: "SCAP Scan Results",
  description: "The outcome of a security scan execution against a target system or environment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scanStatus: str(),
    riskScore: dbl(),
    findingCount: int(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOvalDefinition = defineObject({
  apiName: "OvalDefinition",
  displayName: "OVAL Definition",
  pluralDisplayName: "OVAL Definitions",
  description: "An OVAL (Open Vulnerability and Assessment Language) definition used to assess system state or detect vulnerabilities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    definitionId: str(),
    definitionType: str(),
    family: str(),
    isDeprecated: bool(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCveRecord = defineObject({
  apiName: "CveRecord",
  displayName: "CVE Record",
  pluralDisplayName: "CVE Records",
  description: "A Common Vulnerabilities and Exposures entry representing a publicly known security vulnerability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cveId: str(),
    severity: str(),
    cvssScore: dbl(),
    description: str(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScapContent = defineObject({
  apiName: "ScapContent",
  displayName: "SCAP Content Artifact",
  pluralDisplayName: "SCAP Content Artifacts",
  description: "A versioned security content artifact such as a SCAP content bundle, XCCDF checklist, or OVAL stream.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contentName: str(),
    contentFormat: str(),
    schemaVersion: str(),
    isVerified: bool(),
    uploadedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerNode = defineObject({
  apiName: "WorkerNode",
  displayName: "Worker Node",
  pluralDisplayName: "Worker Nodes",
  description: "A compute worker responsible for executing scan activities and data collection tasks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    capacity: int(),
    currentLoad: int(),
    isHealthy: bool(),
    lastHeartbeatAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkScanResultFromDataSource = defineLink({
  apiName: "scanResultFromDataSource",
  one: {
    object: objScapScanResult,
    metadata: {
      apiName: "sourceRecords",
      displayName: "sourceRecords",
      pluralDisplayName: "sourceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScapDataSource,
    metadata: {
      apiName: "scanResults",
      displayName: "scanResults",
      pluralDisplayName: "scanResults",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOvalDefinitionForCve = defineLink({
  apiName: "ovalDefinitionForCve",
  one: {
    object: objOvalDefinition,
    metadata: {
      apiName: "cveRecords",
      displayName: "cveRecords",
      pluralDisplayName: "cveRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCveRecord,
    metadata: {
      apiName: "ovalDefinitions",
      displayName: "ovalDefinitions",
      pluralDisplayName: "ovalDefinitions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContentArtifactFromSource = defineLink({
  apiName: "contentArtifactFromSource",
  one: {
    object: objScapContent,
    metadata: {
      apiName: "sourceRecords",
      displayName: "sourceRecords",
      pluralDisplayName: "sourceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScapDataSource,
    metadata: {
      apiName: "contentArtifacts",
      displayName: "contentArtifacts",
      pluralDisplayName: "contentArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkerExecutedScan = defineLink({
  apiName: "workerExecutedScan",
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
      apiName: "workerNodes",
      displayName: "workerNodes",
      pluralDisplayName: "workerNodes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContentContainsOval = defineLink({
  apiName: "contentContainsOval",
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
      apiName: "contentArtifacts",
      displayName: "contentArtifacts",
      pluralDisplayName: "contentArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterScapDataSource = defineCreateObjectAction({
  objectType: objScapDataSource,
  apiName: "register-scap-data-source",
  displayName: "Register SCAP Data Source",
  description: "Registers a new SCAP data source endpoint for security content ingestion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceName: reqStr(),
    sourceUrl: reqStr(),
    protocolVersion: reqStr(),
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
  displayName: "Execute Security Scan",
  description: "Initiates a new security scan against a target using registered data sources.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scanStatus: reqStr(),
    riskScore: reqDbl(),
    findingCount: reqInt(),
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
  description: "Publishes a new or updated OVAL definition into the compliance repository.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    definitionId: reqStr(),
    definitionType: reqStr(),
    family: reqStr(),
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
  description: "Marks a CVE record as deprecated or superseded by a newer advisory.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cveId: reqStr(),
    severity: reqStr(),
    cvssScore: reqDbl(),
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
  description: "Runs integrity verification on an uploaded SCAP content artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contentName: reqStr(),
    contentFormat: reqStr(),
    schemaVersion: reqStr(),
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
  description: "Registers a new compute worker for distributed scan execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeName: reqStr(),
    capacity: reqInt(),
    currentLoad: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
