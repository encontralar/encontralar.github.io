import { positive, required, validDate, type EntityId, type TenantEntity, type TenantId } from './shared';

export type OperationKind =
  | 'weighing' | 'planting' | 'harvest' | 'treatment'
  | 'feeding' | 'purchase' | 'sale' | 'other';

export interface OperationInputUsage {
  readonly inputId: EntityId;
  readonly quantity: number;
}

export interface Operation extends TenantEntity {
  readonly propertyId: EntityId;
  readonly kind: OperationKind;
  readonly occurredAt: Date;
  readonly animalIds: readonly EntityId[];
  readonly inputUsages: readonly OperationInputUsage[];
  readonly inventoryMovementIds: readonly string[];
  readonly notes?: string;
}

export interface CreateOperationProps {
  readonly id: EntityId;
  readonly tenantId: TenantId;
  readonly propertyId: EntityId;
  readonly kind: OperationKind;
  readonly occurredAt: Date;
  readonly animalIds?: readonly EntityId[];
  readonly inputUsages?: readonly OperationInputUsage[];
  readonly inventoryMovementIds?: readonly string[];
  readonly notes?: string;
  readonly now: Date;
}

export function createOperation(props: CreateOperationProps): Operation {
  const now = validDate(props.now, 'now');
  const unique = (values: readonly string[], field: string): string[] =>
    [...new Set(values.map((value) => required(value, field)))];
  return {
    id: required(props.id, 'id'), tenantId: required(props.tenantId, 'tenantId'),
    propertyId: required(props.propertyId, 'propertyId'), kind: props.kind,
    occurredAt: validDate(props.occurredAt, 'occurredAt'),
    animalIds: unique(props.animalIds ?? [], 'animalId'),
    inputUsages: (props.inputUsages ?? []).map((usage) => ({
      inputId: required(usage.inputId, 'inputId'), quantity: positive(usage.quantity, 'quantity'),
    })),
    inventoryMovementIds: unique(props.inventoryMovementIds ?? [], 'inventoryMovementId'),
    notes: props.notes?.trim() || undefined, createdAt: now, updatedAt: now,
  };
}
