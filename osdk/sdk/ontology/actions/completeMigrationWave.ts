import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeMigrationWave {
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
    fromStack: {
      displayName: 'FromStack';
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
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    migrationDate: {
      displayName: 'MigrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    salvagedComponents: {
      displayName: 'SalvagedComponents';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    toStack: {
      displayName: 'ToStack';
      multiplicity: false;
      nullable: true;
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
    waveNumber: {
      displayName: 'WaveNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Mark a migration wave as complete, recording the count of salvaged components and final timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fromStack: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly migrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly salvagedComponents?: ActionParam.PrimitiveType<'integer'> | null;

    readonly toStack?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly waveNumber: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a migration wave as complete, recording the count of salvaged components and final timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeMigrationWave.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeMigrationWave.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a migration wave as complete, recording the count of salvaged components and final timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fromStack
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"timestamp">} migrationDate
 * @param {ActionParam.PrimitiveType<"integer">} [salvagedComponents]
 * @param {ActionParam.PrimitiveType<"string">} [toStack]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} waveNumber
 */
export interface completeMigrationWave extends ActionDefinition<completeMigrationWave.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeMigrationWave';
    description: 'Mark a migration wave as complete, recording the count of salvaged components and final timestamp.';
    displayName: 'Complete Migration Wave';
    modifiedEntities: {
      MigrationWave: {
        created: true;
        modified: false;
      };
    };
    parameters: completeMigrationWave.ParamsDefinition;
    rid: 'ri.action.complete-migration-wave';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-migration-wave';

    signatures: completeMigrationWave.Signatures;
  };
  apiName: 'completeMigrationWave';
  type: 'action';
  unsanitizedApiName: 'complete-migration-wave';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeMigrationWave: completeMigrationWave = {
  apiName: 'completeMigrationWave',
  type: 'action',
  unsanitizedApiName: 'complete-migration-wave',
  osdkMetadata: $osdkMetadata,
};
