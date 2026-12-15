export const REPO_FULL_NAME = "cloud-itonami/app-itonami-compintel" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-compintel-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.compintelactoredge" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCompintel" as const;
export const ONTOLOGY_DISPLAY_NAME = "CompIntel Competitive Intelligence Actor Edge" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the frozen edge artifact of the compintel competitive intelligence actor, tracking its appview, MCP relay, BPMN process, and ISIC classification as declared state rather than live service" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/compintel-actor-edge-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CompIntelActorEdge": "entityId",
  "AppviewArtifact": "entityId",
  "McpRelayHandler": "entityId",
  "BpmnProcessDefinition": "entityId",
  "IsicClassification": "entityId",
  "MigrationWave": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-actor-edge": {
    "objectType": "CompIntelActorEdge",
    "primaryKey": "entityId"
  },
  "retire-relay-handler": {
    "objectType": "McpRelayHandler",
    "primaryKey": "entityId"
  },
  "verify-isic-classification": {
    "objectType": "IsicClassification",
    "primaryKey": "entityId"
  },
  "complete-migration-wave": {
    "objectType": "MigrationWave",
    "primaryKey": "entityId"
  },
  "deactivate-appview-artifact": {
    "objectType": "AppviewArtifact",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
