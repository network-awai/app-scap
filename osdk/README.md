<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-scap — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-scap-v1`
- **Display Name**: SCAP Security Content Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `scapSecurityContentToRepositoryAnchor` -> `gov.RepositoryAnchor`, `scapSecurityContentToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CveRecord` (PK: `entityId`) — A Common Vulnerabilities and Exposures entry tracked within the SCAP pipeline.
- `OvalDefinition` (PK: `entityId`) — An OVAL (Open Vulnerability and Assessment Language) definition used to detect system state.
- `ScapDataSource` (PK: `entityId`) — A registered data source providing SCAP content feeds or vulnerability databases.
- `ScapScanResult` (PK: `entityId`) — The outcome of a SCAP compliance or vulnerability scan execution.
- `WorkerNode` (PK: `entityId`) — A compute node provisioned to execute SCAP scans and content processing.
- `ScapContent` (PK: `entityId`) — A versioned SCAP content artifact (XCCDF, OVAL, or CPE bundle) published to the registry.
