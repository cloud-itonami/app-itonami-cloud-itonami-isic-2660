import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateProductionMission {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchSize: {
      displayName: 'BatchSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    executionStatus: {
      displayName: 'ExecutionStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    missionType: {
      displayName: 'MissionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotCellId: {
      displayName: 'RobotCellId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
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
   * Queue a new production or inspection mission for robot execution on a designated robotic cell.
   */
  export interface Params {
    readonly batchSize: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly executionStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly missionType: ActionParam.PrimitiveType<'string'>;

    readonly robotCellId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Queue a new production or inspection mission for robot execution on a designated robotic cell.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateProductionMission.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateProductionMission.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Queue a new production or inspection mission for robot execution on a designated robotic cell.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} batchSize
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [executionStatus]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} missionType
 * @param {ActionParam.PrimitiveType<"string">} robotCellId
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateProductionMission extends ActionDefinition<initiateProductionMission.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateProductionMission';
    description: 'Queue a new production or inspection mission for robot execution on a designated robotic cell.';
    displayName: 'Initiate Production Mission';
    modifiedEntities: {
      ProductionMission: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateProductionMission.ParamsDefinition;
    rid: 'ri.action.initiate-production-mission';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-production-mission';

    signatures: initiateProductionMission.Signatures;
  };
  apiName: 'initiateProductionMission';
  type: 'action';
  unsanitizedApiName: 'initiate-production-mission';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateProductionMission: initiateProductionMission = {
  apiName: 'initiateProductionMission',
  type: 'action',
  unsanitizedApiName: 'initiate-production-mission',
  osdkMetadata: $osdkMetadata,
};
