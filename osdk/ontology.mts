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

export const objAppviewArtifact = defineObject({
  apiName: "AppviewArtifact",
  displayName: "Appview Artifact",
  pluralDisplayName: "Appview Artifacts",
  description: "A static appview artifact (ClojureScript or SvelteKit) deployed as a Cloudflare Worker for the compintel actor edge.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactId: str(),
    buildToolchain: str(),
    isStatic: bool(),
    lastDeployedAt: ts(),
    salvagePath: str(),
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

export const objCompIntelActorEdge = defineObject({
  apiName: "CompIntelActorEdge",
  displayName: "CompIntel Actor Edge",
  pluralDisplayName: "CompIntel Actor Edges",
  description: "The competitive-intelligence actor edge node that receives xrpc requests and routes them via MCP.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorNsid: str(),
    hostDomain: str(),
    isOperational: bool(),
    registeredAt: ts(),
    edgeMode: str(),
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

export const objMcpRelayHandler = defineObject({
  apiName: "McpRelayHandler",
  displayName: "MCP Relay Handler",
  pluralDisplayName: "MCP Relay Handlers",
  description: "A handler that forwards JSON-RPC tools/call requests to an MCP router endpoint.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    handlerPath: str(),
    targetRouterUrl: str(),
    isWired: bool(),
    retiredAt: ts(),
    requestCount: int(),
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

export const objIsicClassification = defineObject({
  apiName: "IsicClassification",
  displayName: "ISIC Classification",
  pluralDisplayName: "ISIC Classifications",
  description: "An ISIC Rev.5 industry classification assigned to a blueprint or actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isicCode: str(),
    classificationLabel: str(),
    isVerified: bool(),
    verifiedAt: ts(),
    confidenceScore: dbl(),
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

export const objMigrationWave = defineObject({
  apiName: "MigrationWave",
  displayName: "Migration Wave",
  pluralDisplayName: "Migration Waves",
  description: "A migration wave tracking the transition from one technology stack to another (e.g. SvelteKit to ClojureScript).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    waveNumber: int(),
    sourceStack: str(),
    targetStack: str(),
    isComplete: bool(),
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

export const objBpmnProcessDefinition = defineObject({
  apiName: "BpmnProcessDefinition",
  displayName: "BPMN Process Definition",
  pluralDisplayName: "BPMN Process Definitions",
  description: "A BPMN process definition governing the lifecycle of an actor edge artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processId: str(),
    namespace: str(),
    isDeployed: bool(),
    deployedAt: ts(),
    version: str(),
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

export const linkHostsAppviewArtifact = defineLink({
  apiName: "hostsAppviewArtifact",
  one: {
    object: objCompIntelActorEdge,
    metadata: {
      apiName: "hostedArtifacts",
      displayName: "hostedArtifacts",
      pluralDisplayName: "hostedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppviewArtifact,
    metadata: {
      apiName: "hostingEdge",
      displayName: "hostingEdge",
      pluralDisplayName: "hostingEdge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRoutesToRelayHandler = defineLink({
  apiName: "routesToRelayHandler",
  one: {
    object: objCompIntelActorEdge,
    metadata: {
      apiName: "relayHandlers",
      displayName: "relayHandlers",
      pluralDisplayName: "relayHandlers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMcpRelayHandler,
    metadata: {
      apiName: "routingEdge",
      displayName: "routingEdge",
      pluralDisplayName: "routingEdge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClassifiedByIsic = defineLink({
  apiName: "classifiedByIsic",
  one: {
    object: objCompIntelActorEdge,
    metadata: {
      apiName: "classifications",
      displayName: "classifications",
      pluralDisplayName: "classifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIsicClassification,
    metadata: {
      apiName: "classifiedEdge",
      displayName: "classifiedEdge",
      pluralDisplayName: "classifiedEdge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByProcess = defineLink({
  apiName: "governedByProcess",
  one: {
    object: objAppviewArtifact,
    metadata: {
      apiName: "governingProcesses",
      displayName: "governingProcesses",
      pluralDisplayName: "governingProcesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBpmnProcessDefinition,
    metadata: {
      apiName: "governedArtifact",
      displayName: "governedArtifact",
      pluralDisplayName: "governedArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTrackedByMigrationWave = defineLink({
  apiName: "trackedByMigrationWave",
  one: {
    object: objAppviewArtifact,
    metadata: {
      apiName: "migrationWaves",
      displayName: "migrationWaves",
      pluralDisplayName: "migrationWaves",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationWave,
    metadata: {
      apiName: "trackedArtifact",
      displayName: "trackedArtifact",
      pluralDisplayName: "trackedArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "compintelActorEdgeToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "compintelActorEdgeGovernedRecords",
      displayName: "compintelActorEdgeGovernedRecords",
      pluralDisplayName: "compintelActorEdgeGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppviewArtifact,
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
  apiName: "compintelActorEdgeToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "compintelActorEdgeDomainItems",
      displayName: "compintelActorEdgeDomainItems",
      pluralDisplayName: "compintelActorEdgeDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppviewArtifact,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCompleteMigrationWave = defineCreateObjectAction({
  objectType: objMigrationWave,
  apiName: "complete-migration-wave",
  displayName: "Complete Migration Wave",
  description: "Marks a migration wave as complete and records the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    waveNumber: reqInt(),
    sourceStack: reqStr(),
    targetStack: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateAppviewArtifact = defineCreateObjectAction({
  objectType: objAppviewArtifact,
  apiName: "deactivate-appview-artifact",
  displayName: "Deactivate Appview Artifact",
  description: "Sets the artifact to non-operational and records the deactivation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactId: reqStr(),
    buildToolchain: reqStr(),
    isStatic: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterActorEdge = defineCreateObjectAction({
  objectType: objCompIntelActorEdge,
  apiName: "register-actor-edge",
  displayName: "Register Actor Edge",
  description: "Registers a new competitive-intelligence actor edge with its NSID and host domain.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorNsid: reqStr(),
    hostDomain: reqStr(),
    isOperational: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRetireRelayHandler = defineCreateObjectAction({
  objectType: objMcpRelayHandler,
  apiName: "retire-relay-handler",
  displayName: "Retire Relay Handler",
  description: "Marks a relay handler as retired and records the retirement timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    handlerPath: reqStr(),
    targetRouterUrl: reqStr(),
    isWired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyIsicClassification = defineCreateObjectAction({
  objectType: objIsicClassification,
  apiName: "verify-isic-classification",
  displayName: "Verify ISIC Classification",
  description: "Verifies an ISIC classification against the reference structure table and updates confidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    isicCode: reqStr(),
    classificationLabel: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
