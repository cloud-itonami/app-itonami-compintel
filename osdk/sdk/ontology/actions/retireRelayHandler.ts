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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    handlerPath: {
      displayName: 'HandlerPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isWired: {
      displayName: 'IsWired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requestCount: {
      displayName: 'RequestCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    retiredAt: {
      displayName: 'RetiredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    targetRouterUrl: {
      displayName: 'TargetRouterUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Marks a relay handler as retired and records the retirement timestamp.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handlerPath: ActionParam.PrimitiveType<'string'>;

    readonly isWired: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly retiredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly targetRouterUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a relay handler as retired and records the retirement timestamp.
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
 * Marks a relay handler as retired and records the retirement timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} handlerPath
 * @param {ActionParam.PrimitiveType<"boolean">} isWired
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [requestCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [retiredAt]
 * @param {ActionParam.PrimitiveType<"string">} targetRouterUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface retireRelayHandler extends ActionDefinition<retireRelayHandler.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'retireRelayHandler';
    description: 'Marks a relay handler as retired and records the retirement timestamp.';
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
