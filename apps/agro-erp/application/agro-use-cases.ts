import { createAnimal, type Animal, type CreateAnimalProps } from '../domain/animal';
import { createCost, type Cost, type CreateCostProps } from '../domain/cost';
import { createInput, type CreateInputProps, type Input } from '../domain/input';
import { createOperation, type CreateOperationProps, type Operation } from '../domain/operation';
import { createProperty, type CreatePropertyProps, type Property } from '../domain/property';
import type { EntityId, TenantEntity, TenantId } from '../domain/shared';
import type { AgroExternalReferences } from '../ports/external-references';
import type { AgroRepositories, TenantRepository } from '../ports/repositories';

export type AgroEntityKind = 'property' | 'animal' | 'input' | 'operation' | 'cost';
export interface AgroActor { readonly tenantId: TenantId; readonly actorId: string; }
export type CreateCommand<T> = Omit<T, 'id' | 'tenantId' | 'now'> & { readonly id?: EntityId };
export type CreatePropertyCommand = CreateCommand<CreatePropertyProps>;
export type CreateAnimalCommand = CreateCommand<CreateAnimalProps>;
export type CreateInputCommand = CreateCommand<CreateInputProps>;
export type CreateOperationCommand = CreateCommand<CreateOperationProps>;
export type CreateCostCommand = CreateCommand<CreateCostProps>;

export interface AgroSnapshot {
  readonly properties: readonly Property[];
  readonly animals: readonly Animal[];
  readonly inputs: readonly Input[];
  readonly operations: readonly Operation[];
  readonly costs: readonly Cost[];
}

export interface AgroUseCaseDependencies {
  readonly repositories: AgroRepositories;
  readonly externalReferences?: AgroExternalReferences;
  readonly nextId: (entity: AgroEntityKind) => EntityId;
  readonly now: () => Date;
}

export class AgroReferenceError extends Error {
  constructor(readonly reference: string, readonly id: string) {
    super(`${reference} '${id}' was not found in this tenant.`);
    this.name = 'AgroReferenceError';
  }
}

export class AgroUseCases {
  constructor(private readonly dependencies: AgroUseCaseDependencies) {}

  private id(kind: AgroEntityKind, requested?: EntityId): EntityId {
    return requested ?? this.dependencies.nextId(kind);
  }

  private async entity<T extends TenantEntity>(
    repository: TenantRepository<T>, tenantId: TenantId, id: EntityId, reference: string,
  ): Promise<T> {
    const entity = await repository.findById(tenantId, id);
    if (!entity) throw new AgroReferenceError(reference, id);
    return entity;
  }

  private async external(
    kind: 'financialEntry' | 'inventoryItem' | 'inventoryMovement',
    tenantId: TenantId,
    id: string,
  ): Promise<void> {
    const port = this.dependencies.externalReferences;
    const exists = port && (kind === 'financialEntry'
      ? await port.financialEntryExists(tenantId, id)
      : kind === 'inventoryItem'
        ? await port.inventoryItemExists(tenantId, id)
        : await port.inventoryMovementExists(tenantId, id));
    if (!exists) throw new AgroReferenceError(kind, id);
  }

  async createProperty(actor: AgroActor, command: CreatePropertyCommand): Promise<Property> {
    const entity = createProperty({
      ...command, id: this.id('property', command.id), tenantId: actor.tenantId,
      now: this.dependencies.now(),
    });
    await this.dependencies.repositories.properties.save(entity);
    return entity;
  }

  async createAnimal(actor: AgroActor, command: CreateAnimalCommand): Promise<Animal> {
    await this.entity(this.dependencies.repositories.properties, actor.tenantId, command.propertyId, 'property');
    const entity = createAnimal({
      ...command, id: this.id('animal', command.id), tenantId: actor.tenantId,
      now: this.dependencies.now(),
    });
    await this.dependencies.repositories.animals.save(entity);
    return entity;
  }

  async createInput(actor: AgroActor, command: CreateInputCommand): Promise<Input> {
    if (command.propertyId) {
      await this.entity(this.dependencies.repositories.properties, actor.tenantId, command.propertyId, 'property');
    }
    if (command.inventoryItemId) {
      await this.external('inventoryItem', actor.tenantId, command.inventoryItemId);
    }
    const entity = createInput({
      ...command, id: this.id('input', command.id), tenantId: actor.tenantId,
      now: this.dependencies.now(),
    });
    await this.dependencies.repositories.inputs.save(entity);
    return entity;
  }

  async createOperation(actor: AgroActor, command: CreateOperationCommand): Promise<Operation> {
    await this.entity(this.dependencies.repositories.properties, actor.tenantId, command.propertyId, 'property');
    for (const animalId of command.animalIds ?? []) {
      const animal = await this.entity(
        this.dependencies.repositories.animals, actor.tenantId, animalId, 'animal',
      );
      if (animal.propertyId !== command.propertyId) throw new AgroReferenceError('animalInProperty', animalId);
    }
    for (const usage of command.inputUsages ?? []) {
      const input = await this.entity(
        this.dependencies.repositories.inputs, actor.tenantId, usage.inputId, 'input',
      );
      if (input.propertyId && input.propertyId !== command.propertyId) {
        throw new AgroReferenceError('inputInProperty', usage.inputId);
      }
    }
    for (const movementId of command.inventoryMovementIds ?? []) {
      await this.external('inventoryMovement', actor.tenantId, movementId);
    }
    const entity = createOperation({
      ...command, id: this.id('operation', command.id), tenantId: actor.tenantId,
      now: this.dependencies.now(),
    });
    await this.dependencies.repositories.operations.save(entity);
    return entity;
  }

  async createCost(actor: AgroActor, command: CreateCostCommand): Promise<Cost> {
    await this.entity(this.dependencies.repositories.properties, actor.tenantId, command.propertyId, 'property');
    if (command.operationId) {
      const operation = await this.entity(
        this.dependencies.repositories.operations, actor.tenantId, command.operationId, 'operation',
      );
      if (operation.propertyId !== command.propertyId) {
        throw new AgroReferenceError('operationInProperty', command.operationId);
      }
    }
    if (command.financialEntryId) {
      await this.external('financialEntry', actor.tenantId, command.financialEntryId);
    }
    const entity = createCost({
      ...command, id: this.id('cost', command.id), tenantId: actor.tenantId,
      now: this.dependencies.now(),
    });
    await this.dependencies.repositories.costs.save(entity);
    return entity;
  }

  async listSnapshot(actor: AgroActor): Promise<AgroSnapshot> {
    const repositories = this.dependencies.repositories;
    const [properties, animals, inputs, operations, costs] = await Promise.all([
      repositories.properties.listByTenant(actor.tenantId),
      repositories.animals.listByTenant(actor.tenantId),
      repositories.inputs.listByTenant(actor.tenantId),
      repositories.operations.listByTenant(actor.tenantId),
      repositories.costs.listByTenant(actor.tenantId),
    ]);
    return { properties, animals, inputs, operations, costs };
  }
}
