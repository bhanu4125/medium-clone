import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { collectRepoMetrics } from './repo-audit';

describe('collectRepoMetrics', () => {
  it('counts source files, test files, and LOC accurately', () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'repo-audit-'));
    const srcDir = path.join(tmp, 'src');
    fs.mkdirSync(srcDir, { recursive: true });
    fs.writeFileSync(path.join(srcDir, 'index.ts'), 'export const a = 1;\nexport const b = 2;\n');
    fs.writeFileSync(path.join(srcDir, 'index.test.ts'), 'import { a } from "./index";\n');

    const metrics = collectRepoMetrics(tmp);
    expect(metrics.totalFiles).toBe(2);
    expect(metrics.sourceFiles).toBe(2);
    expect(metrics.testFiles).toBe(1);
    expect(metrics.totalLoc).toBeGreaterThanOrEqual(4);

    fs.rmSync(tmp, { recursive: true, force: true });
  });
});
