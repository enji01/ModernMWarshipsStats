import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const COUNTRY_PREFIX_RE =
  /^(uss|rf|cn|hms|roks|js|ijn|fs|it|fgs|bap|ins|htms|br|brp|arm|tcg|sns|kri|kdz|hmas|hs|km|bns|kris)/;

const MONTH_MAP = {
  january: 1,
  february: 2,
  march: 3,
  april: 4,
  may: 5,
  june: 6,
  july: 7,
  august: 8,
  september: 9,
  october: 10,
  november: 11,
  december: 12,
};

function parseDateScore(dateStr) {
  if (!dateStr || typeof dateStr !== "string") return 0;
  const parts = dateStr.trim().toLowerCase().split(/\s+/);
  if (parts.length === 2) {
    const m = MONTH_MAP[parts[0]] ?? 0;
    const y = Number(parts[1]) || 0;
    return y * 100 + m;
  }
  const yOnly = Number(dateStr.trim());
  return Number.isFinite(yOnly) ? yOnly * 100 : 0;
}

const EXPLICIT_ALIASES = {
  ships: {
    admiralgrigorovich: "rf-admiral-grigorovich",
    admiralharlamov: "rf-admiral-kharlamov",
    admiralkuznetzov: "rf-admiral-kuznetsov",
    admiralnahimov: "rf-admiral-nakhimov",
    admiralpanteleev: "rf-bpk-admiral-panteleyev",
    admiralushakov: "rf-admiral-ushakov",
    arleighburke: "uss-arleigh-burke-ddg-51",
    ashigara: "js-ashigara-ddg-178",
    bahiag40: "br-bahia-g40",
    barrakuda: "rf-barrakuda-945",
    benitojuarez: "arm-benito-juarez",
    breeze: "rf-breeze",
    cgn41arkansas: "uss-arkansas-cgn-41",
    chang: "htms-chang-lpd-792",
    chennai: "ins-chennai-dg-65",
    ddg993: "uss-kidd-ddg-993",
    ddx: "it-ddx",
    derzkiy: "rf-derzkiy",
    duncan: "hms-duncan-d37",
    f123: "f123",
    ffgx: "uss-ffgx",
    fortworth: "uss-fort-worth-lcs-3",
    geraldford: "uss-gerald-r-ford-cvn-78",
    giuseppegaribaldi: "it-giuseppe-garibaldi-c-551",
    golok: "kri-golok",
    gradsviyajinsk: "rf-grad-sviyazhsk",
    gravely: "uss-gravely-ddg-107",
    hayabusa: "js-hayabusa-pg-824",
    hurricane: "uss-hurricane-pc-3",
    independencelc2: "uss-independence-lcs-2",
    joserizal: "brp-jose-rizal-ffg-14",
    jss: "roks-jss",
    k239belgorod: "rf-belgorod-k-329",
    kddx: "roks-kddx-kdx-iv",
    kdxiiibatchi: "roks-sejong-the-great",
    kurama: "js-kurama-ddh-144",
    kursk: "rf-kursk-k-141",
    nimitz: "uss-nimitz-cvn-68",
    ohio: "uss-ohio-ssbn-726",
    portroyal: "uss-port-royal-cg-73",
    project2164e: "cn-project-1164e",
    project941bis: "rf-atakrp-941-bis",
    projectccg90: "cn-project-cg90",
    projectssa: "cn-ssa",
    queenelizabeth: "hms-queen-elizabeth",
    r91charlesdegaulle: "fs-charles-de-gaulle-r91",
    racingtanker: "oil-tanker",
    s41tiger: "s41-tiger-type-148",
    s5class: "s5",
    seawolf: "uss-seawolf-ssn-21",
    shandong: "cn-type-001a-shandong",
    sovetsk: "rf-sovetsk-karakurt",
    straj: "rf-strazh",
    trent: "hms-trent-p224",
    type022: "cn-type-022",
    type052d: "cn-type-052d-xiamen",
    type053h: "cn-type-053h-jiujiang",
    type053h2g: "cn-type-053h2g-jiangwei",
    type054: "cn-type-054a-jiangkai-ii",
    type055: "cn-type-055-renhai",
    type056: "cn-type-056a-huangshi",
    type075: "cn-type-075",
    type092: "cn-type-092",
    type094: "cn-type-094",
    type636: "cn-type-636",
    type956e: "cn-type-956e-hangzhou",
    type956em: "cn-type-956em-ningbo",
    ulyanovsk: "rf-atakr-ulyanovsk",
    varyag: "rf-varyag",
    vellagulf: "uss-vella-gulf-cg-72",
    xwind4000: "xwind-4000",
    yamato: "ijn-yamato",
    yaroslavmudryi: "rf-yaroslav-mudryi",
    yuriydolgorukiy: "rf-yuriy-dolgorukiy-k-535",
  },
  modules: {
    "40l70dardo": "melara-40l70-dardo-40mm",
    "40mmjprailgun": "type-30-jeag-40-mm",
    "9k502": "uku-9k-502-ii-23-mm",
    a192: "a-192-armat-130-mm",
    a200: "a-200-navigator-152-mm",
    a22: "a-22-140-mm",
    agni1: "agni-1",
    ak100: "ak-100-100-mm",
    ak130: "ak-130-130-mm",
    ak176ma: "ak-176ma-76-mm",
    aswrocket: "roketsan-asw",
    aster30: "aster-30-block-0",
    bofors57l70: "bofors-nag-l70-57-mm",
    bofors57stealth: "bofors-nag-stealth-57-mm",
    boforsl70mk3: "bofors-40l70-mk3-40-mm",
    boforsl70mk4: "bofors-40l70-mk4-40mm",
    boforsm42: "bofors-m42-152mm",
    boforstak: "bofors-sak-57-57-mm",
    bofos57: "bofors-5770-mark-3-57-mm",
    brahmos: "pj-10-brahmos",
    brahmos2: "brahmos-ii",
    bulava: "rsm-56-bulava",
    ch901launcher: "ch-901",
    empmissile: "champ",
    emrg: "mark-9-emrg-280-mm",
    excaliburlaser: "excalibur-perhel",
    gibka: "3m-47-gibka",
    gibkanpk: "3m-47-gibka-anti-tank",
    goalkeeper: "goalkeeper-ciws",
    harpoon: "ugm-84-harpoon",
    hhq10: "hq-10-fl-3000n",
    hhq9: "hhq-9b",
    hjj12: "hjj12-122-mm",
    hjj30: "hjj30-8-300-300-mm",
    hq7: "hhq-7",
    hvgpblock1: "hvgp-block-i",
    iskander: "9k720-iskander",
    jl2slbm: "jl-2",
    jrng6: "jrng-6-ciws",
    k5slbm: "k-5",
    k745: "k745-blue-shark",
    kalibr: "3m-54-kalibr",
    kashtan: "kortik-30-mm",
    kashtanm: "kashtan-m-30-mm",
    koalitsiya: "koalitsiya-f-152-mm",
    landceptor: "sea-ceptor-aa",
    lignex1: "zeus-127-lightning-127-mm",
    lignex1ciws2: "ciws-ii-30mm",
    m142himars: "m142-himars-gmlrs",
    m270launcher: "m270-mlrs-270mm",
    mark45: "mark-45-127-mm",
    micaa3sm: "mica-m",
    mk208: "agm-176-griffin",
    mk26: "mark-26-sm-2",
    mk2a: "mk-iia",
    mk2e: "teseo-mk2e",
    mk45kingfisher: "mk-45-m4-kingfisher-127-mm",
    moskit: "3m-80m-moskit",
    moskitm: "3m-80mve-moskit",
    mrpgkonig: "mrpg-konig-120mm",
    mrpgkonigemrg: "emrg-konig-180-mm",
    mu90: "mu90-impact-323-mm",
    myriad: "myriad-ciws-25-mm",
    nylauncher: "happy-launcher",
    nymlrs: "fireworks-launcher",
    nyswarmer: "happy-swarmer",
    ocav155: "ocav-120-120-mm",
    oerlikonmillenium: "oerlikon-millennium-35-mm",
    onix: "p-800-onix-m",
    onixcluster: "p-800-onyx-cluster-warhead",
    otobreda: "melara-rapid-76-mm",
    otobredacompact: "melara-7662-compact-76-mm",
    otomelara: "melara-7662-super-rapid-76mm",
    penguin119: "agm-119-penguin",
    phalax: "phalanx-ciws-20-mm",
    plrkotvet: "91re1-otvet",
    project447: "project-447-155",
    psc005: "pan-spatial-c-005-130-mm",
    psm001: "pan-spatial-m-001",
    pukguksong4slbm: "pukguksong-4",
    r29lajner: "r-29rmu21-lajner",
    r39slbm: "r-39",
    rbu12000: "rbu-12000-300-mm",
    rbu2500: "rbu-2500-212-mm",
    rbu6000: "rbu-6000-300-mm",
    rg32: "rg-32-mk1-150mm",
    rim116: "rim-116-ram",
    rim161: "rim-161-sm-3",
    rim7: "rim-7-sea-sparrow",
    rpk1vihr: "rpk-1-vikhr",
    rum139: "rum-139-swarmer",
    rur5bsroc: "rur-5b-asroc",
    s300: "s-300",
    s500: "s-500-prometheus",
    sahi209: "sahi-209-block-ii",
    sarma300: "sarma-mlrs-300-mm",
    shkval: "va-111-shkval-533-mm",
    shogun: "den-sho-gun-203-mm",
    shtorms400: "s-400-triumf",
    smart: "smart-launcher-300-mm",
    sovraponte7662: "sovraponte-76-mm",
    spgh155eva: "spgh-eva-155-mm",
    spyder: "spyder-mr",
    sr5: "sr-5-122300",
    ssm700k: "ssm-700k-c-star",
    stratus: "stratus-rs",
    ta5356: "53-56-533-mm",
    ta5365: "53-65k-533-mm",
    tfm155: "bae-systems-15539-tmf-155-mm",
    tomahawk: "bgm-109-tomahawk",
    tomahawkblockv: "bgm-109-tomahawk-block-v",
    tomahawknuke: "bgm-109-tomahawk-nuclear-warhead",
    type079a: "hpj-33b-k-100-mm",
    type1130: "hpj-11-30-mm",
    type12ssm: "type-12-ssm-h",
    type210: "hpj-87-100-mm",
    type24ssm: "type-30-jhgv",
    type6576kit: "type-65-76a-kit",
    type7264a: "type-726-4a",
    type730: "hpj-12-30-mm",
    ufsa2050: "erlik-2050-127-mm",
    ugm133trident2: "ugm-133-trident-ii",
    ugm27a3slbm: "ugm-27-polaris-a-3",
    ugm96slbm: "ugm-96-trident-i",
    ugstphysic2: "ugst-futlyar-533-mm",
    uragan: "m-22-uragan",
    x35: "kh-35",
    x51: "x-51-waverider",
    xm1203: "xm1203-nlos-c-155-mm",
    yj21: "yj-21e",
    zircon: "3m22-zircon",
    zrakpalash: "3m89-palash-30-mm",
    zrkgarpun: "garpun-30mm",
    zrkredut: "9k96-redut",
  },
  aircraft: {},
  uuvs: {},
};

const MULTI_MATCH_ALIASES = {
  modules: {
    "rim-8-talos-nuke": "rim8talosnuke",
    "uku-9k-502-bk-23-mm": "9k502",
    "uku-9k-502-i-23-mm": "9k502",
    "hq-10a": "hhq10",
    "hhq-9c": "hhq9",
    "hhq-9cg": "hhq9",
    "hhq-9h": "hhq9",
    "p-270-moskit": "moskit",
    "p-800-onyx": "onix",
    "breda-7662-super-rapid-76mm": "otomelara",
    "breda-12754-compact-127mm": "otobredacompact",
    "hpj-33b-k-100-mm": "type079a",
    "ak-176-ma-76-mm": "ak176ma",
  },
};

function normalize(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function stripParens(str) {
  return String(str || "").replace(/\([^)]*\)/g, "").trim();
}

function stripCountryPrefix(normStr) {
  return normStr.replace(COUNTRY_PREFIX_RE, "");
}

function stripSlugHash(slug) {
  return String(slug || "").replace(/-[a-z0-9]{8}$/, "");
}

function walkAssetFiles(rootDir, relParts = []) {
  const results = [];
  if (!fs.existsSync(rootDir)) return results;
  for (const entry of fs.readdirSync(rootDir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      results.push(...walkAssetFiles(path.join(rootDir, entry.name), [...relParts, entry.name]));
    } else if (/\.(avif|webp|png|jpe?g)$/i.test(entry.name)) {
      results.push({ file: entry.name, relParts });
    }
  }
  return results;
}

function toPublicPath(folderName, relParts, fileName) {
  const encodedParts = [folderName, ...relParts, fileName].map((p) => encodeURIComponent(p));
  return `/assets/${encodedParts.join("/")}`;
}

function buildFileIndex(folderName) {
  const baseDir = path.join(process.cwd(), "public", "assets", folderName);
  const allEntries = walkAssetFiles(baseDir);

  const byCategory = new Map();
  const lockedMap = new Map();
  const flatMap = new Map();

  for (const { file, relParts } of allEntries) {
    const base = file.replace(/\.[^.]+$/, "");
    const key = normalize(base);
    const info = {
      file,
      relParts,
      publicPath: toPublicPath(folderName, relParts, file),
    };
    if (relParts[0] === "locked") {
      lockedMap.set(key, info);
      continue;
    }
    if (relParts.length > 0) {
      const cat = relParts[0];
      if (!byCategory.has(cat)) byCategory.set(cat, new Map());
      byCategory.get(cat).set(key, info);
    }
    if (!flatMap.has(key)) {
      flatMap.set(key, info);
    }
  }
  return { byCategory, lockedMap, flatMap };
}

function resolveBestAssetPath(item, folderName, fileIndex, defaultSubfolder = "") {
  const fallbackSub = defaultSubfolder ? `${defaultSubfolder}/` : "";
  const defaultPath = `/assets/${folderName}/${fallbackSub}${item.slug}.png`;

  const slugBase = stripSlugHash(item.slug);
  const normSlugFull = normalize(item.slug);
  const normSlugBase = normalize(slugBase);
  const normName = normalize(item.name);
  const normNoParens = normalize(stripParens(item.name));
  const strippedName = stripCountryPrefix(normName);
  const strippedSlug = stripCountryPrefix(normSlugBase);

  // Scoped index: for modules/aircraft with category folders, match strictly within item.category OR locked/
  const catMap =
    item.category && fileIndex.byCategory.has(item.category)
      ? fileIndex.byCategory.get(item.category)
      : fileIndex.byCategory.size > 0 && item.category
      ? new Map()
      : fileIndex.flatMap;

  const searchMaps = item.isLockedOnly ? [fileIndex.lockedMap, catMap] : [catMap, fileIndex.lockedMap];

  const multiAliases = MULTI_MATCH_ALIASES[folderName] || {};
  if (multiAliases[slugBase]) {
    const aliasKey = multiAliases[slugBase];
    for (const m of searchMaps) {
      if (m.has(aliasKey)) return m.get(aliasKey).publicPath;
    }
  }

  const aliases = EXPLICIT_ALIASES[folderName] || {};
  for (const map of searchMaps) {
    if (map.size === 0) continue;

    const reservedFiles = new Set();
    for (const [aliasKey, targetSlugBase] of Object.entries(aliases)) {
      if (map.has(aliasKey)) {
        reservedFiles.add(aliasKey);
        if (slugBase === targetSlugBase) {
          return map.get(aliasKey).publicPath;
        }
      }
    }

    for (const candidate of [
      normSlugFull,
      normSlugBase,
      normName,
      normNoParens,
      strippedName,
      strippedSlug,
    ]) {
      if (candidate && map.has(candidate) && !reservedFiles.has(candidate)) {
        return map.get(candidate).publicPath;
      }
    }

    const matches = [];
    for (const [fileNorm, entry] of map.entries()) {
      if (reservedFiles.has(fileNorm) || fileNorm.length < 4) continue;
      if (normName.includes(fileNorm) || normSlugBase.includes(fileNorm)) {
        matches.push({ fileNorm, entry });
      }
    }
    if (matches.length === 1) {
      return matches[0].entry.publicPath;
    }
    if (matches.length > 1) {
      matches.sort((a, b) => b.fileNorm.length - a.fileNorm.length);
      if (
        matches[0].fileNorm.length >= matches[1].fileNorm.length + 3 &&
        (strippedName.startsWith(matches[0].fileNorm) || normNoParens.startsWith(matches[0].fileNorm))
      ) {
        return matches[0].entry.publicPath;
      }
    }
  }

  return defaultPath;
}

function fillMissingReleaseOrder(items) {
  const unranked = items.filter(
    (it) => typeof it.releaseOrder !== "number" || it.releaseOrder >= 10000
  );
  if (unranked.length === 0) return;
  unranked.sort((a, b) => {
    const da = parseDateScore(a.characteristics?.Date);
    const db = parseDateScore(b.characteristics?.Date);
    if (db !== da) return db - da;
    return a.name.localeCompare(b.name);
  });
  unranked.forEach((item, idx) => {
    item.releaseOrder = 50000 + idx;
  });
}

function computeLockedFlags(dataset) {
  const lockedSlugs = new Set();
  const unlockedSlugs = new Set();
  for (const s of dataset.ships || []) {
    for (const sl of s.slots || []) {
      if (sl.locked) lockedSlugs.add(sl.defaultItemSlug);
      else unlockedSlugs.add(sl.defaultItemSlug);
    }
  }
  for (const list of [dataset.modules || [], dataset.aircraft || [], dataset.uuvs || []]) {
    for (const item of list) {
      const onlyLockedOnShips = lockedSlugs.has(item.slug) && !unlockedSlugs.has(item.slug);
      const internalNoObtain = !item.howToObtain && !unlockedSlugs.has(item.slug);
      item.isLockedOnly = Boolean(onlyLockedOnShips || internalNoObtain);
    }
  }
}

export function publicPathExists(publicPath) {
  if (!publicPath) return false;
  const decoded = decodeURIComponent(publicPath).replace(/^\//, "");
  return fs.existsSync(path.join(process.cwd(), "public", decoded));
}

export function syncLocalAssetsToCatalog() {
  const catalogPath = path.join(process.cwd(), "src", "db", "seed", "catalog.json");
  const dataset = JSON.parse(fs.readFileSync(catalogPath, "utf-8"));

  computeLockedFlags(dataset);

  const shipsFiles = buildFileIndex("ships");
  const modulesFiles = buildFileIndex("modules");
  const aircraftFiles = buildFileIndex("aircraft");
  const uuvFiles = buildFileIndex("uuvs");
  for (const [k, v] of modulesFiles.lockedMap.entries()) {
    if (!aircraftFiles.lockedMap.has(k)) aircraftFiles.lockedMap.set(k, v);
    if (!uuvFiles.lockedMap.has(k)) uuvFiles.lockedMap.set(k, v);
  }

  let shipUpdates = 0;
  let moduleUpdates = 0;
  let aircraftUpdates = 0;
  let uuvUpdates = 0;

  for (const ship of dataset.ships) {
    const next = resolveBestAssetPath(ship, "ships", shipsFiles);
    if (next !== ship.imagePath) shipUpdates++;
    ship.imagePath = next;
  }
  for (const mod of dataset.modules) {
    const fallbackSub =
      mod.category && mod.category !== "aircraft-weapon" ? mod.category : "";
    const next = resolveBestAssetPath(mod, "modules", modulesFiles, fallbackSub);
    if (next !== mod.imagePath) moduleUpdates++;
    mod.imagePath = next;
  }
  const sameNameModMap = new Map();
  for (const mod of dataset.modules) {
    if (publicPathExists(mod.imagePath)) {
      const k = `${mod.category}::${normalize(mod.name)}`;
      if (!sameNameModMap.has(k)) sameNameModMap.set(k, mod.imagePath);
    }
  }
  for (const mod of dataset.modules) {
    if (!publicPathExists(mod.imagePath)) {
      const k = `${mod.category}::${normalize(mod.name)}`;
      if (sameNameModMap.has(k)) {
        mod.imagePath = sameNameModMap.get(k);
        moduleUpdates++;
      }
    }
  }
  for (const air of dataset.aircraft) {
    const next = resolveBestAssetPath(air, "aircraft", aircraftFiles, air.category || "");
    if (next !== air.imagePath) aircraftUpdates++;
    air.imagePath = next;
  }
  for (const uuv of dataset.uuvs) {
    const next = resolveBestAssetPath(uuv, "uuvs", uuvFiles);
    if (next !== uuv.imagePath) uuvUpdates++;
    uuv.imagePath = next;
  }

  fillMissingReleaseOrder(dataset.modules);
  fillMissingReleaseOrder(dataset.aircraft);
  fillMissingReleaseOrder(dataset.uuvs);

  fs.writeFileSync(catalogPath, JSON.stringify(dataset, null, 2) + "\n", "utf-8");

  return {
    shipUpdates,
    moduleUpdates,
    aircraftUpdates,
    uuvUpdates,
    shipsWithLocalFile: dataset.ships.filter((s) => publicPathExists(s.imagePath)).length,
    modulesWithLocalFile: dataset.modules.filter((m) => publicPathExists(m.imagePath)).length,
    aircraftWithLocalFile: dataset.aircraft.filter((a) => publicPathExists(a.imagePath)).length,
    uuvsWithLocalFile: dataset.uuvs.filter((u) => publicPathExists(u.imagePath)).length,
    lockedOnlyModules: dataset.modules.filter((m) => m.isLockedOnly).length,
    unlockedModules: dataset.modules.filter((m) => !m.isLockedOnly).length,
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
) {
  const summary = syncLocalAssetsToCatalog();
  console.log("Local assets, release order & locked flags synced:", summary);
}
