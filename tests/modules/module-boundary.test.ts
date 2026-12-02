import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

interface RestrictedPattern {
  group: string[];
}

interface Override {
  includes: string[];
  linter?: {
    rules?: {
      style?: {
        noRestrictedImports?: {
          options?: { patterns?: RestrictedPattern[] };
        };
      };
    };
  };
}

const root = path.resolve(import.meta.dirname, '../..');
const biome = JSON.parse(
  readFileSync(path.join(root, 'biome.jsonc'), 'utf8'),
) as { overrides?: Override[] };

const moduleIds = readdirSync(path.join(root, 'src/modules'), {
  withFileTypes: true,
})
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

function patternsFor(id: string): string[] {
  const override = biome.overrides?.find((o) =>
    o.includes.includes(`src/modules/${id}/**`),
  );
  const patterns =
    override?.linter?.rules?.style?.noRestrictedImports?.options?.patterns ??
    [];
  return patterns.flatMap((p) => p.group);
}

describe('业务模块边界', () => {
  it.each(moduleIds)('%s 在 biome.jsonc 中配置了模块隔离', (id) => {
    const group = patternsFor(id);
    expect(group).toContain('@/modules/**');
    expect(group).toContain('!@/modules/registry');
    expect(group).toContain(`!@/modules/${id}`);
    expect(group).toContain(`!@/modules/${id}/**`);
    for (const other of moduleIds.filter((m) => m !== id)) {
      expect(group).toContain(`../**/${other}`);
      expect(group).toContain(`../**/${other}/**`);
    }
  });
});
