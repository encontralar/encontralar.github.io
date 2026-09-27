import { nonNegative, required, validDate, type EntityId, type TenantEntity, type TenantId } from './shared';

export interface Input extends TenantEntity {
  readonly propertyId?: EntityId;
  readonly name: string;
  readonly unit: string;
  readonly quantityAvailable: number;
  readonly inventoryItemId?: string;
  readonly active: boolean;
}

export interface CreateInputProps {
  readonly id: EntityId;
  readonly tenantId: TenantId;
  readonly propertyId?: EntityId;
  readonly name: string;
  readonly unit: string;
  readonly quantityAvailable?: number;
  readonly inventoryItemId?: string;
  readonly now: Date;
}

export function createInput(props: CreateInputProps): Input {
  const now = validDate(props.now, 'now');
  return {
    id: required(props.id, 'id'), tenantId: required(props.tenantId, 'tenantId'),
    propertyId: props.propertyId ? required(props.propertyId, 'propertyId') : undefined,
    name: required(props.name, 'name'), unit: required(props.unit, 'unit'),
    quantityAvailable: nonNegative(props.quantityAvailable ?? 0, 'quantityAvailable'),
    inventoryItemId: props.inventoryItemId
      ? required(props.inventoryItemId, 'inventoryItemId')
      : undefined,
    active: true, createdAt: now, updatedAt: now,
  };
}
