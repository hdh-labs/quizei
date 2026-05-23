import { execSync } from "node:child_process";
import { writeFileSync, unlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { SEED_DATA } from "./seed-data";
import type { SeedCategory } from "./seed-data";

function escape(s: string): string {
  return `'${s.replace(/'/g, "''")}'`;
}

function buildSql(categories: SeedCategory[]): string {
  const now = Date.now();
  const lines: string[] = [];

  for (const cat of categories) {
    const catId = crypto.randomUUID();
    lines.push(
      `INSERT OR IGNORE INTO category (id, name, slug, description, createdAt) VALUES (${escape(catId)}, ${escape(cat.name)}, ${escape(cat.slug)}, ${escape(cat.description)}, ${now});`
    );

    for (const q of cat.questions) {
      const qId = crypto.randomUUID();
      lines.push(
        `INSERT OR IGNORE INTO question (id, categoryId, difficulty, text, explanation, createdAt) VALUES (${escape(qId)}, ${escape(catId)}, ${escape(q.difficulty)}, ${escape(q.text)}, ${escape(q.explanation)}, ${now});`
      );

      for (const opt of q.options) {
        const oId = crypto.randomUUID();
        lines.push(
          `INSERT OR IGNORE INTO option (id, questionId, text, isCorrect) VALUES (${escape(oId)}, ${escape(qId)}, ${escape(opt.text)}, ${opt.isCorrect ? 1 : 0});`
        );
      }
    }
  }

  return lines.join("\n");
}

const sql = buildSql(SEED_DATA);
const tmpFile = join(tmpdir(), `quizei-seed-${Date.now()}.sql`);

writeFileSync(tmpFile, sql, "utf8");

try {
  execSync(`wrangler d1 execute quizei-db --local --file="${tmpFile}"`, {
    stdio: "inherit",
  });
} finally {
  unlinkSync(tmpFile);
}
