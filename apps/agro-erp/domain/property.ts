import { nonNegative, required, validDate, type EntityId, type TenantEntity, type TenantId } from './shared';

export interface Property extends TenantEntity {
  readonly name: string;
  readonly registrationCode?: string;
  readonly areaHectares?: number;
  readonly active: boolean;
}

export interface CreatePropertyProps {
  readonly id: EntityId;
  readonly tenantId: TenantId;
  readonly name: string;
  readonly registrationCode?: string;
  readonly areaHectares?: number;
  readonly now: Date;
}

export function createProperty(props: CreatePropertyProps): Property {
  const now = validDate(props.now, 'now');
  return {
    id: required(props.id, 'id'),
    tenantId: required(props.tenantId, 'tenantId'),
    name: required(props.name, 'name'),
    registrationCode: props.registrationCode?.trim() || undefined,
    areaHectares: props.areaHectares === undefined
      ? undefined
      : nonNegative(props.areaHectares, 'areaHectares'),
    active: true,
    createdAt: now,
    updatedAt: now,
  };
}
