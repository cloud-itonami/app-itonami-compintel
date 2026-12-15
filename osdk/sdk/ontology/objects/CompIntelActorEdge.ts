import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AppviewArtifact } from './AppviewArtifact.js';
import type { BpmnProcessDefinition } from './BpmnProcessDefinition.js';
import type { IsicClassification } from './IsicClassification.js';
import type { MigrationWave } from './MigrationWave.js';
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

export namespace CompIntelActorEdge {
  export type PropertyKeys =
    | 'actorNsid'
    | 'createdAt'
    | 'domainSlug'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'frozenAt'
    | 'governanceStatus'
    | 'isicRev5Code'
    | 'isLiveService'
    | 'updatedAt'
    | 'validationDigest'
    | 'waveNumber';

  export interface Links {
    readonly appviewArtifacts: AppviewArtifact.ObjectSet;
    readonly bpmnProcesses: BpmnProcessDefinition.ObjectSet;
    readonly isicClassifications: IsicClassification.ObjectSet;
    readonly migrationWave: $SingleLinkAccessor<MigrationWave>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorNsid'
     */
    readonly actorNsid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DomainSlug'
     */
    readonly domainSlug: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FrozenAt'
     */
    readonly frozenAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsicRev5Code'
     */
    readonly isicRev5Code: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsLiveService'
     */
    readonly isLiveService: $PropType['boolean'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WaveNumber'
     */
    readonly waveNumber: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CompIntelActorEdge, CompIntelActorEdge.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CompIntelActorEdge.Props = keyof CompIntelActorEdge.Props,
  > = $Osdk.Instance<CompIntelActorEdge, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CompIntelActorEdge.Props = keyof CompIntelActorEdge.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CompIntelActorEdge extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CompIntelActorEdge';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CompIntelActorEdge.ObjectSet;
    props: CompIntelActorEdge.Props;
    linksType: CompIntelActorEdge.Links;
    strictProps: CompIntelActorEdge.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CompIntelActorEdge';
    description: "The frozen edge artifact representing the competitive intelligence actor's declared state, including its current appview and retired SvelteKit relay.";
    displayName: 'CompIntel Actor Edge';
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
      appviewArtifacts: $ObjectMetadata.Link<AppviewArtifact, true>;
      bpmnProcesses: $ObjectMetadata.Link<BpmnProcessDefinition, true>;
      isicClassifications: $ObjectMetadata.Link<IsicClassification, true>;
      migrationWave: $ObjectMetadata.Link<MigrationWave, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorNsid'
       */
      actorNsid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DomainSlug'
       */
      domainSlug: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FrozenAt'
       */
      frozenAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsicRev5Code'
       */
      isicRev5Code: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsLiveService'
       */
      isLiveService: $PropertyDef<'boolean', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WaveNumber'
       */
      waveNumber: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.CompIntelActorEdge';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CompIntelActorEdge = {
  type: 'object',
  apiName: 'CompIntelActorEdge',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CompIntelActorEdge',
  },
} satisfies CompIntelActorEdge & { internalDoNotUseMetadata: { rid: string } } as CompIntelActorEdge;
