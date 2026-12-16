<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-compintel — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-compintel-v1`
- **Display Name**: CompIntel Actor Edge Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `compintelActorEdgeToRepositoryAnchor` -> `gov.RepositoryAnchor`, `compintelActorEdgeToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AppviewArtifact` (PK: `entityId`) — A static appview artifact (ClojureScript or SvelteKit) deployed as a Cloudflare Worker for the compintel actor edge.
- `CompIntelActorEdge` (PK: `entityId`) — The competitive-intelligence actor edge node that receives xrpc requests and routes them via MCP.
- `McpRelayHandler` (PK: `entityId`) — A handler that forwards JSON-RPC tools/call requests to an MCP router endpoint.
- `IsicClassification` (PK: `entityId`) — An ISIC Rev.5 industry classification assigned to a blueprint or actor.
- `MigrationWave` (PK: `entityId`) — A migration wave tracking the transition from one technology stack to another (e.g. SvelteKit to ClojureScript).
- `BpmnProcessDefinition` (PK: `entityId`) — A BPMN process definition governing the lifecycle of an actor edge artifact.
