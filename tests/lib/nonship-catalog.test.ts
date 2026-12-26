import { describe, expect, it } from "vitest";
import { DatabaseSync } from "node:sqlite";
import { seedCatalog, loadDefaultCatalog } from "@/db/seed";
import {
  listModulesByCategory,
  getModuleDetailBySlug,
  listAircraftByCategory,
  getAircraftDetailBySlug,
  listUuvs,
  getUuvDetailBySlug,
} from "@/lib/catalog-queries";

describe("E2-S1 Modules, Aircraft, and UUV Catalog Queries", () => {
  it("lists and resolves details for modules across all 6 categories", () => {
    const sqlite = new DatabaseSync(":memory:");
    seedCatalog(sqlite, loadDefaultCatalog());

    const missiles = listModulesByCategory("missile-battery", sqlite);
    expect(missiles.length).toBe(123);
    expect(missiles[0]?.slug).toBe("lrashm-3ufwf8kh");
    expect(missiles[0]?.imagePath).toBe("/assets/modules/missile-battery/LRASHM.avif");

    const lockedHidden = getModuleDetailBySlug("air-defence", "40l70-dardo-ag-40-mm-4wnmi04z", sqlite);
    expect(lockedHidden).not.toBeNull();
    const airDefences = listModulesByCategory("air-defence", sqlite);
    expect(airDefences.length).toBe(72);
    expect(airDefences.some((m) => m.slug === "40l70-dardo-ag-40-mm-4wnmi04z")).toBe(false);

    const lrashm = getModuleDetailBySlug("missile-battery", "lrashm-3ufwf8kh", sqlite);
    expect(lrashm).not.toBeNull();
    expect(lrashm?.name).toBe("LRAShM");
    expect(lrashm?.description.length).toBeGreaterThan(20);
    expect(lrashm?.dpmMax).toBeGreaterThan(lrashm!.dpmBase);
    expect(lrashm?.burstMax).toBeGreaterThan(lrashm!.burstBase);
  });

  it("lists and resolves details for aircraft across all 5 categories", () => {
    const sqlite = new DatabaseSync(":memory:");
    seedCatalog(sqlite, loadDefaultCatalog());

    const strikers = listAircraftByCategory("strike-fighter", sqlite);
    expect(strikers.length).toBe(76);
    expect(strikers[0]?.slug).toBe("fcas-9p7wsqc8");

    const helis = listAircraftByCategory("helicopter", sqlite);
    expect(helis.length).toBe(74);
    expect(helis.some((a) => a.slug === "mi-171shp-8fkmrbib")).toBe(false);

    const f35 = getAircraftDetailBySlug("strike-fighter", "f-35-lightning-ii-g36p7izj", sqlite);
    expect(f35).not.toBeNull();
    expect(f35?.name).toBe("F-35 Lightning II");
    expect(f35?.description.length).toBeGreaterThan(20);
    expect(f35?.burstBase).toBeGreaterThan(0);
  });

  it("lists and resolves details for unmanned vessels", () => {
    const sqlite = new DatabaseSync(":memory:");
    seedCatalog(sqlite, loadDefaultCatalog());

    const uuvs = listUuvs(sqlite);
    expect(uuvs.length).toBe(14);
    expect(uuvs[0]?.slug).toBe("sea-archer-b5246zui");

    const archer = getUuvDetailBySlug("sea-archer-b5246zui", sqlite);
    expect(archer).not.toBeNull();
    expect(archer?.name).toBe("Sea Archer");
    expect(archer?.description.length).toBeGreaterThan(20);
    expect(archer?.slots.length).toBeGreaterThan(0);
    expect(archer?.dpmBase).toBeGreaterThan(0);
  });
});
