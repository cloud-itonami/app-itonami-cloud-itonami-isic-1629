import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionBatch } from './ProductionBatch.js';
import type { SafetyConcern } from './SafetyConcern.js';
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

export namespace ManufacturingEquipment {
  export type PropertyKeys =
    | 'batchId'
    | 'createdAt'
    | 'egressPermitted'
    | 'equipmentId'
    | 'equipmentType'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSafetyCertified'
    | 'lastMaintenanceAt'
    | 'operationalStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly batchRecords: $SingleLinkAccessor<ProductionBatch>;
    readonly concernRecords: SafetyConcern.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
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
     *   display name: 'EquipmentId'
     */
    readonly equipmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EquipmentType'
     */
    readonly equipmentType: $PropType['string'] | undefined;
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
     *   display name: 'IsSafetyCertified'
     */
    readonly isSafetyCertified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastMaintenanceAt'
     */
    readonly lastMaintenanceAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationalStatus'
     */
    readonly operationalStatus: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ManufacturingEquipment, ManufacturingEquipment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ManufacturingEquipment.Props = keyof ManufacturingEquipment.Props,
  > = $Osdk.Instance<ManufacturingEquipment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ManufacturingEquipment.Props = keyof ManufacturingEquipment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ManufacturingEquipment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ManufacturingEquipment';
  primaryKeyApiName: 'equipmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ManufacturingEquipment.ObjectSet;
    props: ManufacturingEquipment.Props;
    linksType: ManufacturingEquipment.Links;
    strictProps: ManufacturingEquipment.StrictProps;
    requiredProps: 'equipmentId';
    apiName: 'ManufacturingEquipment';
    description: 'A piece of shop equipment (cutting lathe, molding press, weaving loom) tracked for maintenance scheduling and operational status.';
    displayName: 'Manufacturing Equipment';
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
      batchRecords: $ObjectMetadata.Link<ProductionBatch, false>;
      concernRecords: $ObjectMetadata.Link<SafetyConcern, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'equipmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EquipmentId'
       */
      equipmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EquipmentType'
       */
      equipmentType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsSafetyCertified'
       */
      isSafetyCertified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastMaintenanceAt'
       */
      lastMaintenanceAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationalStatus'
       */
      operationalStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ManufacturingEquipment';
    status: 'ACTIVE';
    titleProperty: 'equipmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const ManufacturingEquipment = {
  type: 'object',
  apiName: 'ManufacturingEquipment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'equipmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ManufacturingEquipment',
  },
} satisfies ManufacturingEquipment & { internalDoNotUseMetadata: { rid: string } } as ManufacturingEquipment;
