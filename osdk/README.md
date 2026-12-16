<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-malak — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-malak-v1`
- **Display Name**: Malak Threat Intelligence Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `malakThreatIntelToRepositoryAnchor` -> `gov.RepositoryAnchor`, `malakThreatIntelToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ThreatActor` (PK: `entityId`) — A cybercriminal entity tracked by the malak platform, with risk scoring and attribution metadata.
- `Malaknote` (PK: `noteId`) — A public disclosure document produced from OSINT analysis of a threat actor, published to GitHub as structured markdown.
- `OsintSource` (PK: `sourceId`) — An open-source intelligence source verified and tracked for reliability and provenance.
- `InferenceLoop` (PK: `loopId`) — An active inference investigation cycle that iterates over evidence to refine threat actor profiles.
- `EdgeRefusalGate` (PK: `gateId`) — A governance gate at the edge tier that enforces egress and execution policies before actions proceed.
- `MalakComponent` (PK: `componentId`) — A deployable software component (WASM module, MCP component, or SvelteKit app) within the malak platform.
