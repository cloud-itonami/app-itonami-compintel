import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace retireRelayHandler {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isWired: {
      displayName: 'IsWired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    protocolVersion: {
      displayName: 'ProtocolVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relayPath: {
      displayName: 'RelayPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestCount: {
      displayName: 'RequestCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    routerHost: {
      displayName: 'RouterHost';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    salvagedAt: {
      displayName: 'SalvagedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark an MCP relay handler as retired and unconnected, recording the salvage timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isWired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly protocolVersion: ActionParam.PrimitiveType<'string'>;

    readonly relayPath: ActionParam.PrimitiveType<'string'>;

    readonly requestCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly routerHost: ActionParam.PrimitiveType<'string'>;

    readonly salvagedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an MCP relay handler as retired and unconnected, recording the salvage timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: retireRelayHandler.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<retireRelayHandler.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an MCP relay handler as retired and unconnected, recording the salvage timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isWired]
 * @param {ActionParam.PrimitiveType<"string">} protocolVersion
 * @param {ActionParam.PrimitiveType<"string">} relayPath
 * @param {ActionParam.PrimitiveType<"integer">} [requestCount]
 * @param {ActionParam.PrimitiveType<"string">} routerHost
 * @param {ActionParam.PrimitiveType<"timestamp">} [salvagedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface retireRelayHandler extends ActionDefinition<retireRelayHandler.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'retireRelayHandler';
    description: 'Mark an MCP relay handler as retired and unconnected, recording the salvage timestamp.';
    displayName: 'Retire Relay Handler';
    modifiedEntities: {
      McpRelayHandler: {
        created: true;
        modified: false;
      };
    };
    parameters: retireRelayHandler.ParamsDefinition;
    rid: 'ri.action.retire-relay-handler';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'retire-relay-handler';

    signatures: retireRelayHandler.Signatures;
  };
  apiName: 'retireRelayHandler';
  type: 'action';
  unsanitizedApiName: 'retire-relay-handler';
  osdkMetadata: typeof $osdkMetadata;
}

export const retireRelayHandler: retireRelayHandler = {
  apiName: 'retireRelayHandler',
  type: 'action',
  unsanitizedApiName: 'retire-relay-handler',
  osdkMetadata: $osdkMetadata,
};
