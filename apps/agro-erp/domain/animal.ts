import { positive, required, validDate, type EntityId, type TenantEntity, type TenantId } from './shared';

export type AnimalSex = 'female' | 'male' | 'unknown';
export type AnimalStatus = 'active' | 'sold' | 'deceased';

export interface Animal extends TenantEntity {
  readonly propertyId: EntityId;
  readonly identifier: string;
  readonly species: string;
  readonly breed?: string;
  readonly sex: AnimalSex;
  readonly birthDate?: Date;
  readonly weightKg?: number;
  readonly status: AnimalStatus;
}

export interface CreateAnimalProps {
  readonly id: EntityId;
  readonly tenantId: TenantId;
  readonly propertyId: EntityId;
  readonly identifier: string;
  readonly species: string;
  readonly breed?: string;
  readonly sex?: AnimalSex;
  readonly birthDate?: Date;
  readonly weightKg?: number;
  readonly now: Date;
}

export function createAnimal(props: CreateAnimalProps): Animal {
  const now = validDate(props.now, 'now');
  const birthDate = props.birthDate ? validDate(props.birthDate, 'birthDate') : undefined;
  if (birthDate && birthDate > now) throw new Error('birthDate cannot be in the future.');
  return {
    id: required(props.id, 'id'), tenantId: required(props.tenantId, 'tenantId'),
    propertyId: required(props.propertyId, 'propertyId'),
    identifier: required(props.identifier, 'identifier'), species: required(props.species, 'species'),
    breed: props.breed?.trim() || undefined, sex: props.sex ?? 'unknown', birthDate,
    weightKg: props.weightKg === undefined ? undefined : positive(props.weightKg, 'weightKg'),
    status: 'active', createdAt: now, updatedAt: now,
  };
}
