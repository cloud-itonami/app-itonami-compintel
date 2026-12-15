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
  description: "Common governed interface for cloud-itonami/app-itonami-compintel under ADR-2608130100 and ADR-0093.",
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

export const objCompIntelActorEdge = defineObject({
  apiName: "CompIntelActorEdge",
  displayName: "CompIntel Actor Edge",
  pluralDisplayName: "CompIntel Actor Edges",
  description: "The frozen edge artifact representing the competitive intelligence actor's declared state, including its current appview and retired SvelteKit relay.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorNsid: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    frozenAt: ts(),
    isLiveService: bool(),
    waveNumber: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppviewArtifact = defineObject({
  apiName: "AppviewArtifact",
  displayName: "Appview Artifact",
  pluralDisplayName: "Appview Artifacts",
  description: "A static appview artifact within the compintel repository, tracking its build toolchain, source entry points, and deployment target.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactId: str(),
    buildToolchain: str(),
    sourceEntryPath: str(),
    deploymentTarget: str(),
    lastModified: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMcpRelayHandler = defineObject({
  apiName: "McpRelayHandler",
  displayName: "MCP Relay Handler",
  pluralDisplayName: "MCP Relay Handlers",
  description: "The JSON-RPC relay handler that forwarded POST /xrpc/<nsid> requests as MCP tools/call invocations, now retired and unconnected.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    relayPath: str(),
    protocolVersion: str(),
    routerHost: str(),
    isWired: bool(),
    salvagedAt: ts(),
    requestCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBpmnProcessDefinition = defineObject({
  apiName: "BpmnProcessDefinition",
  displayName: "BPMN Process Definition",
  pluralDisplayName: "BPMN Process Definitions",
  description: "A BPMN process definition artifact from the contracts repository, tracking competitor monitoring workflows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processKey: str(),
    processName: str(),
    contractPath: str(),
    fileSizeBytes: int(),
    isPresentInRepo: bool(),
    lastSynced: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIsicClassification = defineObject({
  apiName: "IsicClassification",
  displayName: "ISIC Classification",
  pluralDisplayName: "ISIC Classifications",
  description: "An ISIC Rev.5 industry classification record used to categorize the compintel actor within the registry catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    classificationCode: str(),
    classificationLabel: str(),
    domainSlug: str(),
    catalogEntryId: str(),
    isVerified: bool(),
    verifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationWave = defineObject({
  apiName: "MigrationWave",
  displayName: "Migration Wave",
  pluralDisplayName: "Migration Waves",
  description: "A migration wave record tracking the transition from SvelteKit edge to ClojureScript appview, including retired components.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    waveNumber: int(),
    migrationDate: ts(),
    fromStack: str(),
    toStack: str(),
    salvagedComponents: int(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorEdgeHasAppview = defineLink({
  apiName: "actorEdgeHasAppview",
  one: {
    object: objCompIntelActorEdge,
    metadata: {
      apiName: "appviewArtifacts",
      displayName: "appviewArtifacts",
      pluralDisplayName: "appviewArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppviewArtifact,
    metadata: {
      apiName: "actorEdge",
      displayName: "actorEdge",
      pluralDisplayName: "actorEdge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorEdgeHasBpmnProcess = defineLink({
  apiName: "actorEdgeHasBpmnProcess",
  one: {
    object: objCompIntelActorEdge,
    metadata: {
      apiName: "bpmnProcesses",
      displayName: "bpmnProcesses",
      pluralDisplayName: "bpmnProcesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBpmnProcessDefinition,
    metadata: {
      apiName: "actorEdge",
      displayName: "actorEdge",
      pluralDisplayName: "actorEdge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorEdgeHasIsicClassification = defineLink({
  apiName: "actorEdgeHasIsicClassification",
  one: {
    object: objCompIntelActorEdge,
    metadata: {
      apiName: "isicClassifications",
      displayName: "isicClassifications",
      pluralDisplayName: "isicClassifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIsicClassification,
    metadata: {
      apiName: "actorEdge",
      displayName: "actorEdge",
      pluralDisplayName: "actorEdge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppviewHasRelayHandler = defineLink({
  apiName: "appviewHasRelayHandler",
  one: {
    object: objAppviewArtifact,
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
      apiName: "appview",
      displayName: "appview",
      pluralDisplayName: "appview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationWaveCoversActorEdge = defineLink({
  apiName: "migrationWaveCoversActorEdge",
  one: {
    object: objMigrationWave,
    metadata: {
      apiName: "coveredActorEdges",
      displayName: "coveredActorEdges",
      pluralDisplayName: "coveredActorEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompIntelActorEdge,
    metadata: {
      apiName: "migrationWave",
      displayName: "migrationWave",
      pluralDisplayName: "migrationWave",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterActorEdge = defineCreateObjectAction({
  objectType: objCompIntelActorEdge,
  apiName: "register-actor-edge",
  displayName: "Register Actor Edge",
  description: "Register a new competitive intelligence actor edge artifact with its NSID, ISIC classification, and domain slug.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorNsid: reqStr(),
    isicRev5Code: reqStr(),
    domainSlug: reqStr(),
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
  description: "Mark an MCP relay handler as retired and unconnected, recording the salvage timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    relayPath: reqStr(),
    protocolVersion: reqStr(),
    routerHost: reqStr(),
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
  description: "Verify an ISIC Rev.5 classification against the authoritative structure table and record the verification timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    classificationCode: reqStr(),
    classificationLabel: reqStr(),
    domainSlug: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMigrationWave = defineCreateObjectAction({
  objectType: objMigrationWave,
  apiName: "complete-migration-wave",
  displayName: "Complete Migration Wave",
  description: "Mark a migration wave as complete, recording the count of salvaged components and final timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    waveNumber: reqInt(),
    migrationDate: reqTs(),
    fromStack: reqStr(),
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
  description: "Deactivate an appview artifact when it is no longer wired into the runtime, recording the deactivation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactId: reqStr(),
    buildToolchain: reqStr(),
    sourceEntryPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
