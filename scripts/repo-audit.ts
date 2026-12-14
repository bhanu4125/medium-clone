import fs from 'node:fs';
import path from 'node:path';

export interface RepoMetrics {
  totalFiles: number;
  sourceFiles: number;
  testFiles: number;
  totalLoc: number;
  sourceToTotalRatio: number;
}

const IGNORED_DIRS = new Set(['node_modules', '.next', 'dist', 'coverage', '.git']);
const CODE_EXTENSIONS = new Set(['.ts', '.tsx', '.prisma', '.css', '.yml', '.mjs', '.sh']);

export function collectRepoMetrics(rootDir: string): RepoMetrics {
  let totalFiles = 0;
  let sourceFiles = 0;
  let testFiles = 0;
  let totalLoc = 0;

  function walk(dir: string): void {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (IGNORED_DIRS.has(entry.name)) continue;
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
        continue;
      }

      const ext = path.extname(entry.name);
      if (!CODE_EXTENSIONS.has(ext)) continue;

      totalFiles += 1;
      const lines = fs.readFileSync(fullPath, 'utf8').split('\n').length;
      totalLoc += lines;

      if (entry.name.includes('.test.') || entry.name.includes('.spec.')) {
        testFiles += 1;
      }
      if (fullPath.includes(`${path.sep}src${path.sep}`) || fullPath.includes(`${path.sep}e2e${path.sep}`)) {
        sourceFiles += 1;
      }
    }
  }

  walk(rootDir);

  return {
    totalFiles,
    sourceFiles,
    testFiles,
    totalLoc,
    sourceToTotalRatio: totalFiles > 0 ? Number((sourceFiles / totalFiles).toFixed(2)) : 0,
  };
}

if (process.argv[1]?.endsWith('repo-audit.ts')) {
  const metrics = collectRepoMetrics(process.cwd());
  console.warn('Repository Audit:', JSON.stringify(metrics, null, 2));
}
