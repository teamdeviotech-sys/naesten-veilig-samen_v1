import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { formatEuro, monthlyEquivalent, siteConfig } from "@/config/site";
import { buildChecklist, calculateScore, improvementAreas, questions } from "@/lib/readiness";

const assetsDir = join(import.meta.dirname, "..", "assets");

describe("lovable asset migration", () => {
  it("serves images from /images/, not Lovable CDN paths", () => {
    const files = readdirSync(assetsDir).filter((f) => f.endsWith(".asset.json"));
    expect(files.length).toBeGreaterThan(0);
    for (const file of files) {
      const raw = readFileSync(join(assetsDir, file), "utf8");
      expect(raw).not.toMatch(/__l5e|lovable|project_id|r2_key/i);
      const parsed = JSON.parse(raw) as { url?: string };
      expect(parsed.url?.startsWith("/images/")).toBe(true);
    }
  });
});

describe("pricing", () => {
  it("is €24,95 per year, about €2,08 per month", () => {
    expect(formatEuro(siteConfig.pricing.yearly)).toBe("€24,95");
    expect(formatEuro(monthlyEquivalent(siteConfig.pricing.yearly))).toBe("€2,08");
  });
});

describe("readiness check", () => {
  it("asks five to seven questions", () => {
    expect(questions.length).toBeGreaterThanOrEqual(5);
    expect(questions.length).toBeLessThanOrEqual(7);
  });

  it("scores all 'ja' as 100 and all 'nog niet' as 0", () => {
    expect(calculateScore(questions.map(() => "ja" as const))).toBe(100);
    expect(calculateScore(questions.map(() => "nee" as const))).toBe(0);
  });

  it("counts 'gedeeltelijk' as half", () => {
    expect(calculateScore(["gedeeltelijk", "gedeeltelijk"])).toBe(50);
    expect(calculateScore(["ja", "nee", "gedeeltelijk", "ja"])).toBe(63);
  });

  it("suggests only the topics that are not fully arranged", () => {
    const areas = improvementAreas(["ja", "nee", "gedeeltelijk"]);
    expect(areas.map((q) => q.id)).toEqual(["financien", "documenten"]);
  });

  it("builds a checklist without the arranged topics, 'nog niet' first", () => {
    const list = buildChecklist(["ja", "gedeeltelijk", "nee", "ja", "nee"]);
    expect(list.map((i) => i.topic)).toEqual(["Documenten", "Abonnementen", "Bankzaken"]);
    expect(buildChecklist(questions.map(() => "ja" as const))).toEqual([]);
  });
});
