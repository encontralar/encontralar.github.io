import type { Animal } from '../domain/animal';
import type { Cost } from '../domain/cost';
import type { Input } from '../domain/input';
import type { Operation } from '../domain/operation';
import type { Property } from '../domain/property';
import type { EntityId, TenantEntity, TenantId } from '../domain/shared';

export interface TenantRepository<T extends TenantEntity> {
  findById(tenantId: TenantId, id: EntityId): Promise<T | null>;
  listByTenant(tenantId: TenantId): Promise<readonly T[]>;
  save(entity: T): Promise<void>;
}

export interface PropertyRepository extends TenantRepository<Property> {}
export interface AnimalRepository extends TenantRepository<Animal> {}
export interface InputRepository extends TenantRepository<Input> {}
export interface OperationRepository extends TenantRepository<Operation> {}
export interface CostRepository extends TenantRepository<Cost> {}

export interface AgroRepositories {
  readonly properties: PropertyRepository;
  readonly animals: AnimalRepository;
  readonly inputs: InputRepository;
  readonly operations: OperationRepository;
  readonly costs: CostRepository;
}
