import type {
  LegacyEntityKind,
  LegacyImportIssue,
  LegacyImportReport,
} from '../ports/legacy-import';
import type { TenantId } from '../domain/shared';

const ENTITY_KINDS: readonly LegacyEntityKind[] = [
  'property', 'animal', 'input', 'operation', 'cost',
];

export interface BuildLegacyImportReportInput {
  readonly tenantId: TenantId;
  readonly source: string;
  readonly startedAt: Date;
  readonly finishedAt: Date;
  readonly dryRun: boolean;
  readonly imported?: Partial<Record<LegacyEntityKind, number>>;
  readonly skipped?: Partial<Record<LegacyEntityKind, number>>;
  readonly issues?: readonly LegacyImportIssue[];
}

function counts(values: Partial<Record<LegacyEntityKind, number>> | undefined) {
  return Object.fromEntries(ENTITY_KINDS.map((kind) => [kind, values?.[kind] ?? 0])) as
    Record<LegacyEntityKind, number>;
}

export function buildLegacyImportReport(input: BuildLegacyImportReportInput): LegacyImportReport {
  if (input.finishedAt < input.startedAt) throw new Error('finishedAt cannot precede startedAt.');
  const imported = counts(input.imported);
  const skipped = counts(input.skipped);
  for (const kind of ENTITY_KINDS) {
    if (!Number.isSafeInteger(imported[kind]) || imported[kind] < 0) throw new Error(`Invalid imported.${kind}.`);
    if (!Number.isSafeInteger(skipped[kind]) || skipped[kind] < 0) throw new Error(`Invalid skipped.${kind}.`);
    if (input.dryRun && imported[kind] !== 0) throw new Error('A dry-run cannot report imported records.');
  }
  return { ...input, imported, skipped, issues: [...(input.issues ?? [])] };
}
