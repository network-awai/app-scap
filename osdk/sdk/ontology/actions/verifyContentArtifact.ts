import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyContentArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contentFormat: {
      displayName: 'ContentFormat';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contentName: {
      displayName: 'ContentName';
      multiplicity: false;
      nullable: false;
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    schemaVersion: {
      displayName: 'SchemaVersion';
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
    uploadedAt: {
      displayName: 'UploadedAt';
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
   * Runs integrity verification on an uploaded SCAP content artifact.
   */
  export interface Params {
    readonly contentFormat: ActionParam.PrimitiveType<'string'>;

    readonly contentName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly schemaVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly uploadedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs integrity verification on an uploaded SCAP content artifact.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyContentArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyContentArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs integrity verification on an uploaded SCAP content artifact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contentFormat
 * @param {ActionParam.PrimitiveType<"string">} contentName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} schemaVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [uploadedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyContentArtifact extends ActionDefinition<verifyContentArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyContentArtifact';
    description: 'Runs integrity verification on an uploaded SCAP content artifact.';
    displayName: 'Verify Content Artifact';
    modifiedEntities: {
      ScapContent: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyContentArtifact.ParamsDefinition;
    rid: 'ri.action.verify-content-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-content-artifact';

    signatures: verifyContentArtifact.Signatures;
  };
  apiName: 'verifyContentArtifact';
  type: 'action';
  unsanitizedApiName: 'verify-content-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyContentArtifact: verifyContentArtifact = {
  apiName: 'verifyContentArtifact',
  type: 'action',
  unsanitizedApiName: 'verify-content-artifact',
  osdkMetadata: $osdkMetadata,
};
