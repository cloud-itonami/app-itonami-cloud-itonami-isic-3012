import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordWaterTestResult {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buoyancyScore: {
      displayName: 'BuoyancyScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    passed: {
      displayName: 'Passed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    stabilityScore: {
      displayName: 'StabilityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    testedAt: {
      displayName: 'TestedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    testId: {
      displayName: 'TestId';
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
   * Records buoyancy and stability scores for a finished boat and marks pass/fail status.
   */
  export interface Params {
    readonly buoyancyScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly passed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly stabilityScore: ActionParam.PrimitiveType<'double'>;

    readonly testedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly testId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records buoyancy and stability scores for a finished boat and marks pass/fail status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordWaterTestResult.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordWaterTestResult.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records buoyancy and stability scores for a finished boat and marks pass/fail status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} buoyancyScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [passed]
 * @param {ActionParam.PrimitiveType<"double">} stabilityScore
 * @param {ActionParam.PrimitiveType<"timestamp">} testedAt
 * @param {ActionParam.PrimitiveType<"string">} testId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordWaterTestResult extends ActionDefinition<recordWaterTestResult.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordWaterTestResult';
    description: 'Records buoyancy and stability scores for a finished boat and marks pass/fail status.';
    displayName: 'Record Water Test Result';
    modifiedEntities: {
      WaterTestRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordWaterTestResult.ParamsDefinition;
    rid: 'ri.action.record-water-test-result';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-water-test-result';

    signatures: recordWaterTestResult.Signatures;
  };
  apiName: 'recordWaterTestResult';
  type: 'action';
  unsanitizedApiName: 'record-water-test-result';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordWaterTestResult: recordWaterTestResult = {
  apiName: 'recordWaterTestResult',
  type: 'action',
  unsanitizedApiName: 'record-water-test-result',
  osdkMetadata: $osdkMetadata,
};
