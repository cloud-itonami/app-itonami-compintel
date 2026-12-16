export const REPO_FULL_NAME = "cloud-itonami/app-itonami-compintel" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-compintel-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.compintelactoredge" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCompintel" as const;
export const ONTOLOGY_DISPLAY_NAME = "CompIntel Actor Edge Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the frozen competitive-intelligence actor edge, its appview artifacts, MCP relay handlers, ISIC classifications, and migration waves." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "compintelActorEdgeToRepositoryAnchor",
    "fromObject": "AppviewArtifact",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "compintelActorEdgeToCanonicalParent",
    "fromObject": "AppviewArtifact",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/compintel-actor-edge-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AppviewArtifact": "entityId",
  "CompIntelActorEdge": "entityId",
  "McpRelayHandler": "entityId",
  "IsicClassification": "entityId",
  "MigrationWave": "entityId",
  "BpmnProcessDefinition": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "complete-migration-wave": {
    "objectType": "MigrationWave",
    "primaryKey": "entityId"
  },
  "deactivate-appview-artifact": {
    "objectType": "AppviewArtifact",
    "primaryKey": "entityId"
  },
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
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
