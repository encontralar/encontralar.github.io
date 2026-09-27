import type { TenantId } from '../domain/shared';

/** IDs are opaque; this boundary never imports Financeiro or Estoque models. */
export interface AgroExternalReferences {
  financialEntryExists(tenantId: TenantId, financialEntryId: string): Promise<boolean>;
  inventoryItemExists(tenantId: TenantId, inventoryItemId: string): Promise<boolean>;
  inventoryMovementExists(tenantId: TenantId, inventoryMovementId: string): Promise<boolean>;
}
