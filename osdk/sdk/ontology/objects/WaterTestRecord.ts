import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ManufacturingLine } from './ManufacturingLine.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WaterTestRecord {
  export type PropertyKeys =
    | 'buoyancyScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'passed'
    | 'stabilityScore'
    | 'testedAt'
    | 'testId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly waterTestRecords: ManufacturingLine.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BuoyancyScore'
     */
    readonly buoyancyScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Passed'
     */
    readonly passed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StabilityScore'
     */
    readonly stabilityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TestedAt'
     */
    readonly testedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TestId'
     */
    readonly testId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WaterTestRecord, WaterTestRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WaterTestRecord.Props = keyof WaterTestRecord.Props,
  > = $Osdk.Instance<WaterTestRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WaterTestRecord.Props = keyof WaterTestRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WaterTestRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WaterTestRecord';
  primaryKeyApiName: 'testId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WaterTestRecord.ObjectSet;
    props: WaterTestRecord.Props;
    linksType: WaterTestRecord.Links;
    strictProps: WaterTestRecord.StrictProps;
    requiredProps: 'testId';
    apiName: 'WaterTestRecord';
    description: 'A record of buoyancy and stability testing performed on a finished boat on water-test benches.';
    displayName: 'Water Test Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      waterTestRecords: $ObjectMetadata.Link<ManufacturingLine, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'testId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BuoyancyScore'
       */
      buoyancyScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Passed'
       */
      passed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StabilityScore'
       */
      stabilityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestedAt'
       */
      testedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestId'
       */
      testId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WaterTestRecord';
    status: 'ACTIVE';
    titleProperty: 'testId';
    type: 'object';
    visibility: undefined;
  };
}

export const WaterTestRecord = {
  type: 'object',
  apiName: 'WaterTestRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'testId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WaterTestRecord',
  },
} satisfies WaterTestRecord & { internalDoNotUseMetadata: { rid: string } } as WaterTestRecord;
