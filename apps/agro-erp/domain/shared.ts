export type TenantId = string;
export type EntityId = string;
export type MoneyCents = number;
export type CurrencyCode = string;

export interface TenantEntity {
  readonly id: EntityId;
  readonly tenantId: TenantId;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export class AgroDomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AgroDomainError';
  }
}

export function required(value: string, field: string): string {
  const normalized = value.trim();
  if (!normalized) throw new AgroDomainError(`${field} is required.`);
  return normalized;
}

export function positive(value: number, field: string): number {
  if (!Number.isFinite(value) || value <= 0) {
    throw new AgroDomainError(`${field} must be greater than zero.`);
  }
  return value;
}

export function nonNegative(value: number, field: string): number {
  if (!Number.isFinite(value) || value < 0) {
    throw new AgroDomainError(`${field} cannot be negative.`);
  }
  return value;
}

export function money(value: number): MoneyCents {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new AgroDomainError('amountCents must be a non-negative safe integer.');
  }
  return value;
}

export function validDate(value: Date, field: string): Date {
  if (Number.isNaN(value.getTime())) throw new AgroDomainError(`${field} must be a valid date.`);
  return new Date(value.getTime());
}
