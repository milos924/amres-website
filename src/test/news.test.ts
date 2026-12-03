import { describe, expect, it } from "vitest";

import { news, queryNews } from "@/data/news";

describe("news archive", () => {
  it("shows 9 news per page", () => {
    expect(queryNews(news, {}).items).toHaveLength(9);
    expect(queryNews(news, { strana: 2 }).items).toHaveLength(news.length - 9);
  });

  it("filters by category", () => {
    const r = queryNews(news, { kategorija: "Инфраструктура" });
    expect(r.items.every((n) => n.category === "Инфраструктура")).toBe(true);
    expect(r.total).toBe(3);
  });

  it("searches titles case-insensitively", () => {
    expect(queryNews(news, { q: "EDUROAM" }).items[0]?.slug).toBe("eduroam-na-preko-2000-lokacija");
  });
});
