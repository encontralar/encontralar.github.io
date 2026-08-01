import { money, required, validDate, type CurrencyCode, type EntityId, type MoneyCents, type TenantEntity, type TenantId } from './shared';

export interface Cost extends TenantEntity {
  readonly propertyId: EntityId;
  readonly operationId?: EntityId;
  readonly description: string;
  readonly amountCents: MoneyCents;
  readonly currency: CurrencyCode;
  readonly incurredOn: Date;
  readonly financialEntryId?: string;
}

export interface CreateCostProps {
  readonly id: EntityId;
  readonly tenantId: TenantId;
  readonly propertyId: EntityId;
  readonly operationId?: EntityId;
  readonly description: string;
  readonly amountCents: MoneyCents;
  readonly currency?: CurrencyCode;
  readonly incurredOn: Date;
  readonly financialEntryId?: string;
  readonly now: Date;
}

export function createCost(props: CreateCostProps): Cost {
  const now = validDate(props.now, 'now');
  const currency = required(props.currency ?? 'BRL', 'currency').toUpperCase();
  if (!/^[A-Z]{3}$/.test(currency)) throw new Error('currency must be a three-letter ISO code.');
  return {
    id: required(props.id, 'id'), tenantId: required(props.tenantId, 'tenantId'),
    propertyId: required(props.propertyId, 'propertyId'),
    operationId: props.operationId ? required(props.operationId, 'operationId') : undefined,
    description: required(props.description, 'description'), amountCents: money(props.amountCents),
    currency, incurredOn: validDate(props.incurredOn, 'incurredOn'),
    financialEntryId: props.financialEntryId
      ? required(props.financialEntryId, 'financialEntryId')
      : undefined,
    createdAt: now, updatedAt: now,
  };
}
