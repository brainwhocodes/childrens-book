import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';

export interface MigrationResult {
  databasePath: string;
  currentVersion: number;
  applied: string[];
  unapplied: string[];
  appliedThisRun: number;
}

const MIGRATIONS_DIR = path.join(__dirname, '../../migrations');

function getMigrationFileIds(): string[] {
  if (!existsSync(MIGRATIONS_DIR)) {
    return [];
  }

  const migrationFiles = readdirSync(MIGRATIONS_DIR)
    .filter((name) => /^\d+_.*\.sql$/i.test(name))
    .sort();

  return migrationFiles;
}

function ensureMigrationTable(db: Database.Database): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS __migrations (
      id TEXT PRIMARY KEY,
      file_name TEXT NOT NULL UNIQUE,
      executed_at TEXT NOT NULL
    );
  `);
}

export function runMigrations(databasePath: string): MigrationResult {
  const dbDir = path.dirname(databasePath);
  mkdirSync(dbDir, { recursive: true });
  const db = new Database(databasePath);
  try {
    ensureMigrationTable(db);

    const knownFiles = getMigrationFileIds();
    const appliedRows = db
      .prepare('SELECT file_name FROM __migrations ORDER BY file_name ASC')
      .all()
      .map((row) => String((row as { file_name: string }).file_name));

    const appliedSet = new Set(appliedRows);
    const unapplied = knownFiles.filter((fileName) => !appliedSet.has(fileName));
    const transaction = db.transaction(() => {
      let count = 0;
      for (const fileName of unapplied) {
        const sql = readFileSync(path.join(MIGRATIONS_DIR, fileName), 'utf8');
        db.exec(sql);
        const id = fileName.replace(/\.sql$/i, '');
        db.prepare('INSERT INTO __migrations (id, file_name, executed_at) VALUES (?, ?, ?)').run(id, fileName, new Date().toISOString());
        count += 1;
      }
      return count;
    });

    const appliedThisRun = transaction();
    const refreshed = db
      .prepare('SELECT file_name FROM __migrations ORDER BY file_name ASC')
      .all()
      .map((row) => String((row as { file_name: string }).file_name));

    return {
      databasePath,
      currentVersion: refreshed.length,
      applied: refreshed,
      unapplied: getMigrationFileIds().filter((fileName) => !refreshed.includes(fileName)),
      appliedThisRun
    };
  } finally {
    db.close();
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const dbPath = process.argv[2] ?? 'data/app.sqlite';
  const result = runMigrations(dbPath);
  console.log('[migrations] complete', result);
}
