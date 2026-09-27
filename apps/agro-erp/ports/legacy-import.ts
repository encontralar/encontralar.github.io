import type { TenantId } from '../domain/shared';

export type LegacyEntityKind = 'property' | 'animal' | 'input' | 'operation' | 'cost';
export type LegacyIssueSeverity = 'warning' | 'error';

export interface LegacyImportIssue {
  readonly severity: LegacyIssueSeverity;
  readonly code: string;
  readonly entity: LegacyEntityKind;
  readonly sourceKey?: string;
  readonly row?: number;
  readonly field?: string;
  readonly message: string;
}

export interface LegacyImportReport {
  readonly tenantId: TenantId;
  readonly source: string;
  readonly startedAt: Date;
  readonly finishedAt: Date;
  readonly dryRun: boolean;
  readonly imported: Readonly<Record<LegacyEntityKind, number>>;
  readonly skipped: Readonly<Record<LegacyEntityKind, number>>;
  readonly issues: readonly LegacyImportIssue[];
}

export interface LegacyImportReportSink {
  save(report: LegacyImportReport): Promise<void>;
}
