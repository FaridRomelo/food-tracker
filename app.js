(function () {
  "use strict";

  const STORE_KEY = "food-tracker-v1";
  const GH_KEY = "food-tracker-gh";
  const THEME_KEY = "food-tracker-theme";
  const TAB_KEY = "food-tracker-tab";
  const GH_FILE = "food-data.json";

  const DEFAULT_STORES = ["Самбери", "Раз Два", "Пятёрочка", "Ближний"];
  const GROUP_LABELS = {
    protein: "Белок",
    veg_fruit: "Овощи/фрукты",
    carb: "Гарнир/хлеб",
    snack: "Перекус",
    drink: "Напиток"
  };

  // Стартовая база (30 продуктов): первые 7 с реальных фото Фарида + его базовые
  const SEED_PRODUCTS = [
    { id: "sausage", name: "Сосиски Мусульманские", unit: "1 шт (~70г)", kcal: 162, protein: 7.4, group: "protein", readyToEat: true, packSize: 6, estPrice: 21.2, storePrices: { "Самбери": 21.2 }, fav: true },
    { id: "bread", name: "Батон Студенческий (хлеб)", unit: "1 кусок (~35г)", kcal: 93, protein: 2.8, group: "carb", readyToEat: true, packSize: 7, estPrice: 5.7, storePrices: { "Самбери": 5.7 }, fav: true },
    { id: "tomato", name: "Помидор красный КНР", unit: "1 шт (~185г)", kcal: 39, protein: 1.1, group: "veg_fruit", readyToEat: true, packSize: 1, estPrice: 28, storePrices: { "Самбери": 28 }, fav: true },
    { id: "mandarin", name: "Танжерин / Мандарин", unit: "1 шт (~90г)", kcal: 35, protein: 0.6, group: "veg_fruit", readyToEat: true, packSize: 4, estPrice: 18, storePrices: { "Самбери": 18 }, fav: true },
    { id: "mintai_rice", name: "Минтай жареный с рисом (250г)", unit: "1 порция (250г)", kcal: 536, protein: 18.0, group: "protein", readyToEat: true, packSize: 1, estPrice: 180, storePrices: {}, fav: true },
    { id: "mango_juice", name: "Сок манго Jin Yi Niu (1.25л)", unit: "1 стакан (250мл)", kcal: 53, protein: 0.0, group: "drink", readyToEat: true, packSize: 5, estPrice: 30, storePrices: {}, fav: true },
    { id: "mayo_maheev", name: "Майонез Махеевъ (переп. яйцо)", unit: "1 ст. ложка (~15г)", kcal: 91, protein: 0.0, group: "snack", readyToEat: true, packSize: 12, estPrice: 7, storePrices: {}, fav: true },

    { id: "egg_fried", name: "Яйцо жареное", unit: "1 шт", kcal: 95, protein: 6.5, group: "protein", readyToEat: false, packSize: 10, estPrice: 14, fav: true },
    { id: "egg_boiled", name: "Яйцо варёное", unit: "1 шт", kcal: 75, protein: 6.3, group: "protein", readyToEat: false, packSize: 10, estPrice: 14, fav: true },
    { id: "milk", name: "Молоко 2.5%", unit: "1 стакан (250мл)", kcal: 130, protein: 7.0, group: "drink", readyToEat: true, packSize: 4, estPrice: 28, fav: true },
    { id: "coffee_milk", name: "Кофе с молоком", unit: "1 чашка", kcal: 60, protein: 2.0, group: "drink", readyToEat: true, packSize: 1, estPrice: 18, fav: true },
    { id: "coffee_black", name: "Кофе чёрный", unit: "1 чашка", kcal: 5, protein: 0.0, group: "drink", readyToEat: true, packSize: 1, estPrice: 10, fav: true },

    { id: "chicken_breast", name: "Куриная грудка", unit: "1 порция (~150г)", kcal: 175, protein: 33.0, group: "protein", readyToEat: false, packSize: 4, estPrice: 75, fav: false },
    { id: "chicken_leg", name: "Куриная голень/бедро", unit: "1 порция (~150г)", kcal: 250, protein: 26.0, group: "protein", readyToEat: false, packSize: 4, estPrice: 65, fav: false },
    { id: "tvorog", name: "Творог 5%", unit: "1 пачка (180г)", kcal: 218, protein: 28.8, group: "protein", readyToEat: true, packSize: 1, estPrice: 85, fav: false },
    { id: "kefir", name: "Кефир / Ряженка", unit: "1 стакан (250мл)", kcal: 125, protein: 7.5, group: "protein", readyToEat: true, packSize: 2, estPrice: 45, fav: false },
    { id: "cheese", name: "Сыр", unit: "1 ломтик (~30г)", kcal: 105, protein: 7.2, group: "protein", readyToEat: true, packSize: 6, estPrice: 40, fav: false },
    { id: "fish_can", name: "Тунец / горбуша (банка)", unit: "1 банка (~185г)", kcal: 190, protein: 32.0, group: "protein", readyToEat: true, packSize: 1, estPrice: 145, fav: false },
    { id: "buckwheat", name: "Гречка (варёная)", unit: "1 порция (~200г)", kcal: 220, protein: 7.5, group: "carb", readyToEat: false, packSize: 8, estPrice: 16, fav: false },
    { id: "rice", name: "Рис (варёный)", unit: "1 порция (~200г)", kcal: 240, protein: 5.0, group: "carb", readyToEat: false, packSize: 8, estPrice: 15, fav: false },
    { id: "pasta", name: "Макароны (варёные)", unit: "1 порция (~200г)", kcal: 250, protein: 8.0, group: "carb", readyToEat: false, packSize: 5, estPrice: 20, fav: false },
    { id: "oatmeal", name: "Овсянка", unit: "1 порция (50г сух.)", kcal: 185, protein: 6.0, group: "carb", readyToEat: false, packSize: 8, estPrice: 14, fav: false },
    { id: "cucumber", name: "Огурец", unit: "1 шт (~110г)", kcal: 17, protein: 0.9, group: "veg_fruit", readyToEat: true, packSize: 1, estPrice: 30, fav: false },
    { id: "apple", name: "Яблоко", unit: "1 шт (~160г)", kcal: 78, protein: 0.6, group: "veg_fruit", readyToEat: true, packSize: 1, estPrice: 30, fav: false },
    { id: "banana", name: "Банан", unit: "1 шт (~120г)", kcal: 108, protein: 1.3, group: "veg_fruit", readyToEat: true, packSize: 1, estPrice: 25, fav: false },
    { id: "cabbage", name: "Капуста / салат", unit: "1 порция (~150г)", kcal: 42, protein: 2.2, group: "veg_fruit", readyToEat: true, packSize: 4, estPrice: 20, fav: false },
    { id: "shawarma", name: "Шаурма", unit: "1 шт", kcal: 560, protein: 24.0, group: "snack", readyToEat: true, packSize: 1, estPrice: 240, fav: false },
    { id: "chocolate", name: "Шоколадка / батончик", unit: "1 шт (~50г)", kcal: 265, protein: 3.0, group: "snack", readyToEat: true, packSize: 1, estPrice: 80, fav: false },
    { id: "pastry", name: "Булочка / выпечка", unit: "1 шт", kcal: 310, protein: 5.5, group: "snack", readyToEat: true, packSize: 1, estPrice: 65, fav: false },
    { id: "soda", name: "Сладкий напиток 0.5л", unit: "1 бутылка", kcal: 210, protein: 0.0, group: "snack", readyToEat: true, packSize: 1, estPrice: 90, fav: false }
  ];

  const MON = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
  const WD = ["вс", "пн", "вт", "ср", "чт", "пт", "сб"];

  // ---------- утилиты ----------
  const pad = (n) => String(n).padStart(2, "0");
  const key = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const parse = (k) => {
    const [y, m, d] = k.split("-").map(Number);
    return new Date(y, m - 1, d);
  };
  const add = (k, n) => {
    const d = parse(k);
    d.setDate(d.getDate() + n);
    return key(d);
  };
  const todayK = () => key(new Date());
  const human = (k) => {
    const d = parse(k);
    return d.getDate() + " " + MON[d.getMonth()];
  };
  const $ = (id) => document.getElementById(id);

  function el(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    if (attrs) {
      for (const a in attrs) {
        const v = attrs[a];
        if (v == null || v === false) continue;
        if (a === "class") e.className = v;
        else if (a === "text") e.textContent = v;
        else if (a.startsWith("on")) e.addEventListener(a.slice(2), v);
        else e.setAttribute(a, v === true ? "" : v);
      }
    }
    for (const k of kids) {
      if (k != null && k !== false) e.append(k);
    }
    return e;
  }

  function debounce(fn, ms) {
    let t;
    return (...a) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...a), ms);
    };
  }

  const ls = {
    get(k, d) {
      try {
        const v = localStorage.getItem(k);
        return v == null ? d : JSON.parse(v);
      } catch (e) {
        return d;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(k, JSON.stringify(v));
      } catch (e) {}
    }
  };

  let toastT;
  function toast(t) {
    const e = $("toast");
    e.textContent = t;
    e.hidden = false;
    clearTimeout(toastT);
    toastT = setTimeout(() => {
      e.hidden = true;
    }, 2600);
  }

  function utf8ToB64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function b64ToUtf8(b64) {
    const clean = b64.replace(/\s+/g, "");
    const bin = atob(clean);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder("utf-8").decode(bytes);
  }

  const round1 = (n) => Math.round((Number(n) || 0) * 10) / 10;
  const fmtRub = (n) => Math.round(Number(n) || 0) + " ₽";

  // ---------- состояние ----------
  const UPDATED_FROM_PHOTOS = new Set(["sausage", "bread", "tomato", "mandarin"]);

  function createInitialState() {
    const products = {};
    for (const p of SEED_PRODUCTS) {
      products[p.id] = Object.assign({}, p, { storePrices: Object.assign({}, p.storePrices || {}) });
    }
    return {
      days: {},
      products,
      pantry: {},
      stores: DEFAULT_STORES.slice(),
      urges: [],
      measurements: [],
      settings: {
        mode: "observe",
        startDate: todayK(),
        kcalTarget: 2200,
        proteinTarget: 100,
        stepsTarget: 6000
      },
      meta: { updatedAt: new Date().toISOString() }
    };
  }

  function normalizeState(raw) {
    const base = createInitialState();
    if (!raw || typeof raw !== "object") return base;
    const products = Object.assign({}, base.products);
    if (raw.products && typeof raw.products === "object") {
      for (const [id, p] of Object.entries(raw.products)) {
        if (!p || !p.name) continue;
        const seedItem = base.products[id];
        const mergedPrices = Object.assign(
          {},
          seedItem && seedItem.storePrices ? seedItem.storePrices : {},
          p.storePrices && typeof p.storePrices === "object" ? p.storePrices : {}
        );
        if (id === "sausage" && mergedPrices["Самбери"] === 15.9) {
          mergedPrices["Самбери"] = 21.2;
        }
        if (seedItem && UPDATED_FROM_PHOTOS.has(id)) {
          products[id] = Object.assign({}, p, {
            name: seedItem.name,
            unit: seedItem.unit,
            kcal: seedItem.kcal,
            protein: seedItem.protein,
            packSize: seedItem.packSize,
            estPrice: seedItem.estPrice,
            fav: seedItem.fav,
            storePrices: mergedPrices
          });
        } else {
          products[id] = Object.assign(
            { id, unit: "1 шт", kcal: 0, protein: 0, group: "carb", readyToEat: true, packSize: 1, estPrice: 0 },
            seedItem || {},
            p,
            { storePrices: mergedPrices }
          );
        }
      }
    }
    return {
      days: raw.days && typeof raw.days === "object" ? raw.days : {},
      products,
      pantry: raw.pantry && typeof raw.pantry === "object" ? raw.pantry : {},
      stores: Array.isArray(raw.stores) && raw.stores.length ? raw.stores : base.stores,
      urges: Array.isArray(raw.urges) ? raw.urges : [],
      measurements: Array.isArray(raw.measurements) ? raw.measurements : [],
      settings: Object.assign({}, base.settings, raw.settings || {}),
      meta: Object.assign({ updatedAt: new Date().toISOString() }, raw.meta || {})
    };
  }

  let S = normalizeState(ls.get(STORE_KEY, null));
  ls.set(STORE_KEY, S);

  // ---------- GitHub Sync (food-data.json) ----------
  let ghConf = Object.assign({ owner: "FaridRomelo", repo: "english-tracker-data", token: "" }, ls.get(GH_KEY, null) || {});
  let ghSha = null;
  let ghSyncing = false;

  function setSyncLabel(text, mode) {
    const elSync = $("sync");
    elSync.textContent = text;
    elSync.className = "sync" + (mode ? " " + mode : "");
    const st = $("gh-status");
    if (st) {
      st.textContent = text;
      st.className = "gh-status" + (mode ? " " + mode : "");
    }
  }

  function hasGh() {
    return !!(ghConf.owner && ghConf.repo && ghConf.token);
  }

  function ghUrl() {
    return (
      "https://api.github.com/repos/" +
      encodeURIComponent(ghConf.owner.trim()) +
      "/" +
      encodeURIComponent(ghConf.repo.trim()) +
      "/contents/" +
      GH_FILE
    );
  }

  function ghHeaders() {
    return {
      Authorization: "Bearer " + ghConf.token.trim(),
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json"
    };
  }

  async function pushToGitHub(isRetry) {
    if (!hasGh()) {
      setSyncLabel("Локально на устройстве", "");
      return;
    }
    if (ghSyncing && !isRetry) return;
    ghSyncing = true;
    setSyncLabel("Синхронизация…", "");

    try {
      const body = {
        message: "Sync food tracker " + new Date().toISOString().slice(0, 19),
        content: utf8ToB64(JSON.stringify(S, null, 2))
      };
      if (ghSha) body.sha = ghSha;

      const res = await fetch(ghUrl(), {
        method: "PUT",
        headers: ghHeaders(),
        body: JSON.stringify(body)
      });

      if (res.status === 409 && !isRetry) {
        const cur = await fetch(ghUrl(), { headers: ghHeaders(), cache: "no-store" });
        if (cur.ok) {
          const j = await cur.json();
          ghSha = j.sha || null;
          ghSyncing = false;
          return pushToGitHub(true);
        }
      }

      if (!res.ok) {
        const msg = res.status === 401 || res.status === 403 ? "Ошибка токена GitHub (" + res.status + ")" : "GitHub ошибка (" + res.status + ")";
        setSyncLabel(msg, "err");
        ghSyncing = false;
        return;
      }

      const out = await res.json();
      if (out && out.content && out.content.sha) ghSha = out.content.sha;
      setSyncLabel("Сохранено на GitHub ✓", "ok");
    } catch (e) {
      setSyncLabel("Офлайн — сохранено локально", "");
    } finally {
      ghSyncing = false;
    }
  }

  const schedulePush = debounce(() => pushToGitHub(false), 1500);

  function saveState(skipPush) {
    S.meta.updatedAt = new Date().toISOString();
    ls.set(STORE_KEY, S);
    if (!skipPush && hasGh()) schedulePush();
  }

  async function syncFromGitHub(forcePull) {
    if (!hasGh()) {
      setSyncLabel("Локально на устройстве", "");
      return;
    }
    setSyncLabel("Проверяю GitHub…", "");
    try {
      const res = await fetch(ghUrl(), { headers: ghHeaders(), cache: "no-store" });
      if (res.status === 404) {
        ghSha = null;
        await pushToGitHub(false);
        return;
      }
      if (!res.ok) {
        setSyncLabel("Ошибка GitHub (" + res.status + ")", "err");
        return;
      }
      const data = await res.json();
      ghSha = data.sha || null;
      const remoteRaw = JSON.parse(b64ToUtf8(data.content || ""));
      const remote = normalizeState(remoteRaw);
      const rTime = Date.parse((remote.meta && remote.meta.updatedAt) || "") || 0;
      const lTime = Date.parse((S.meta && S.meta.updatedAt) || "") || 0;

      if (forcePull || rTime > lTime) {
        S = remote;
        ls.set(STORE_KEY, S);
        renderAll();
        setSyncLabel("Подтянуто с GitHub ✓", "ok");
      } else if (lTime > rTime) {
        await pushToGitHub(false);
      } else {
        setSyncLabel("Сохранено на GitHub ✓", "ok");
      }
    } catch (e) {
      setSyncLabel("Офлайн — данные на устройстве", "");
    }
  }

  // ---------- помощники дня ----------
  function getDay(k) {
    const raw = S.days[k] || {};
    return {
      entries: Array.isArray(raw.entries) ? raw.entries.slice() : [],
      steps: Number(raw.steps) || 0,
      note: raw.note || ""
    };
  }

  function putDay(k, d) {
    S.days[k] = d;
    saveState();
  }

  function dayTotals(k) {
    const d = getDay(k);
    let kcal = 0;
    let protein = 0;
    let rub = 0;
    let snackKcal = 0;
    let snackRub = 0;
    const groups = { protein: 0, veg_fruit: 0, carb: 0, snack: 0, drink: 0 };
    const eatenIds = new Set();

    for (const e of d.entries) {
      const eKcal = Number(e.kcal) || 0;
      const eProt = Number(e.protein) || 0;
      const eRub = Number(e.rub) || 0;
      kcal += eKcal;
      protein += eProt;
      rub += eRub;
      if (eKcal > 0 && e.group && groups[e.group] != null) groups[e.group]++;
      if (eKcal > 0 && e.productId) eatenIds.add(e.productId);
      if (e.group === "snack") {
        snackKcal += eKcal;
        snackRub += eRub;
      }
    }
    return {
      kcal: Math.round(kcal),
      protein: round1(protein),
      rub: Math.round(rub),
      snackKcal: Math.round(snackKcal),
      snackRub: Math.round(snackRub),
      steps: d.steps,
      entries: d.entries,
      groups,
      eatenIds
    };
  }

  function dayHonest(k) {
    const d = getDay(k);
    return d.entries.length > 0 || d.steps > 0;
  }

  function dayInTarget(k) {
    if (!dayHonest(k)) return false;
    const t = dayTotals(k);
    const hasFood = t.entries.some((e) => (Number(e.kcal) || 0) > 0);
    if (hasFood) return t.kcal <= (S.settings.kcalTarget || 2200) + 100;
    return t.steps >= (S.settings.stepsTarget || 6000);
  }

  function streak() {
    let d = todayK();
    if (!dayHonest(d)) d = add(d, -1);
    let n = 0;
    let miss = 0;
    const floor = S.settings.startDate || todayK();
    while (d >= floor) {
      if (dayHonest(d)) {
        n++;
        miss = 0;
      } else {
        miss++;
        if (miss >= 2) break;
      }
      d = add(d, -1);
    }
    return n;
  }

  function productList() {
    return Object.values(S.products);
  }

  function bestPriceFor(product, storeFilter, includeEst) {
    const sp = product.storePrices || {};
    if (storeFilter && storeFilter !== "__any__") {
      if (sp[storeFilter] != null && sp[storeFilter] > 0) {
        return { price: Number(sp[storeFilter]), store: storeFilter, isEst: false };
      }
      if (includeEst && product.estPrice > 0) {
        return { price: Number(product.estPrice), store: storeFilter, isEst: true };
      }
      return null;
    }

    let best = null;
    for (const [st, pr] of Object.entries(sp)) {
      const val = Number(pr);
      if (val > 0 && (!best || val < best.price)) {
        best = { price: val, store: st, isEst: false };
      }
    }
    if (best) return best;
    if (includeEst && product.estPrice > 0) {
      return { price: Number(product.estPrice), store: "ориентир", isEst: true };
    }
    return null;
  }

  function hasRealPrice(product) {
    return Object.values(product.storePrices || {}).some((v) => Number(v) > 0);
  }

  function freqMap(daysBack) {
    const counts = {};
    const t = todayK();
    for (let i = 0; i < daysBack; i++) {
      const k = add(t, -i);
      const d = getDay(k);
      for (const e of d.entries) {
        if (e.productId && (Number(e.kcal) || 0) > 0) {
          counts[e.productId] = (counts[e.productId] || 0) + 1;
        }
      }
    }
    return counts;
  }

  function fillStoreSelect(sel, includeAny) {
    const prev = sel.value;
    sel.textContent = "";
    if (includeAny) sel.append(el("option", { value: "__any__", text: "Любой магазин (где дешевле)" }));
    for (const st of S.stores) sel.append(el("option", { value: st, text: st }));
    if (prev && [...sel.options].some((o) => o.value === prev)) sel.value = prev;
  }

  // ---------- вкладки ----------
  let tab = ls.get(TAB_KEY, "today");
  function showTab(t) {
    tab = t;
    ls.set(TAB_KEY, t);
    document.querySelectorAll("nav.tabs button").forEach((b) =>
      b.setAttribute("aria-selected", String(b.dataset.tab === t))
    );
    for (const v of ["today", "products", "budget", "stats"]) {
      $("v-" + v).hidden = v !== t;
    }
    window.scrollTo(0, 0);
  }
  document.querySelectorAll("nav.tabs button").forEach((b) =>
    b.addEventListener("click", () => {
      showTab(b.dataset.tab);
      renderAll();
    })
  );

  // ---------- СЕГОДНЯ: Hero & День ----------
  function renderHero() {
    const t = todayK();
    const tot = dayTotals(t);
    const cfg = S.settings;
    const kcalTarget = cfg.kcalTarget || 2200;
    const stepsTarget = cfg.stepsTarget || 6000;
    const protTarget = cfg.proteinTarget || 100;
    const dayNum = Math.max(1, Math.round((parse(t) - parse(cfg.startDate || t)) / 864e5) + 1);

    const modeTitle = cfg.mode === "observe" ? "Месяц наблюдения · день " + dayNum + " из 30" : "Режим сброса веса";
    const pct = Math.min(100, Math.round((tot.kcal / kcalTarget) * 100));
    const pBar = el("i");
    pBar.style.width = pct + "%";

    const honest = dayHonest(t);
    const inTarget = dayInTarget(t);

    const h = $("hero");
    h.textContent = "";
    h.append(
      el("span", { class: "eyebrow", text: modeTitle + " · цепочка " + streak() + " дн." }),
      el("div", { class: "id-line", text: "«Я человек, который управляет своей едой, телом и бюджетом»" }),
      el(
        "div",
        { class: "hero-metrics" },
        el("div", { class: "hm" }, el("span", { class: "v", text: tot.kcal + " / " + kcalTarget }), el("span", { class: "l", text: "ккал · белок " + tot.protein + "/" + protTarget + "г" })),
        el("div", { class: "hm" }, el("span", { class: "v", text: fmtRub(tot.rub) }), el("span", { class: "l", text: "потрачено сегодня" })),
        el("div", { class: "hm" }, el("span", { class: "v", text: String(tot.steps) }), el("span", { class: "l", text: "шаги (цель " + stepsTarget + ")" }))
      ),
      el("div", { class: "pbar" }, pBar),
      el(
        "div",
        { class: "wins" },
        el("div", { class: "win-pill" + (honest ? " on" : ""), text: (honest ? "✓ " : "○ ") + "Победа 1: честный день" }),
        el("div", { class: "win-pill" + (inTarget ? " on" : ""), text: (inTarget ? "★ " : "○ ") + "Победа 2: в ориентире дня" })
      )
    );
  }

  function renderDayState() {
    const box = $("daystate");
    box.textContent = "";
    const t = todayK();
    const y = add(t, -1);
    const y2 = add(t, -2);
    const floor = S.settings.startDate || t;
    if (dayHonest(t)) {
      box.append(el("div", { class: "donebar", text: "✓ Сегодняшний день уже в полосе. Даже если был перебор ккал — честность сохраняет цепочку." }));
      return;
    }
    const anyBefore = Object.keys(S.days).some((k) => k < y && dayHonest(k));
    if (!anyBefore) return;
    if (!dayHonest(y) && !dayHonest(y2) && y2 >= floor) {
      box.append(el("div", { class: "warn", text: "Два дня без записей, цепочка сбросилась. Начни заново за 5 секунд: внеси шаги или 1 продукт." }));
    } else if (!dayHonest(y)) {
      box.append(el("div", { class: "warn", text: "Вчера был пропуск. Сегодня запиши хотя бы 1 приём пищи или шаги — два дня подряд пропускать нельзя." }));
    }
  }

  function renderSteps() {
    const d = getDay(todayK());
    $("steps-chip").textContent = d.steps + " шагов";
    if (document.activeElement !== $("steps-val")) {
      $("steps-val").value = d.steps ? String(d.steps) : "";
    }
  }

  $("steps-save").addEventListener("click", () => {
    const val = Math.max(0, parseInt($("steps-val").value, 10) || 0);
    const k = todayK();
    const d = getDay(k);
    d.steps = val;
    putDay(k, d);
    toast("Шаги обновлены: " + val);
    renderAll();
  });
  $("steps-1k").addEventListener("click", () => {
    const k = todayK();
    const d = getDay(k);
    d.steps = (d.steps || 0) + 1000;
    putDay(k, d);
    toast("+1000 шагов");
    renderAll();
  });
  $("steps-2k").addEventListener("click", () => {
    const k = todayK();
    const d = getDay(k);
    d.steps = (d.steps || 0) + 2000;
    putDay(k, d);
    toast("+2000 шагов");
    renderAll();
  });

  // ---------- СЕГОДНЯ: Полка «Дома сейчас» и быстрый ввод ----------
  function addToPantry(pid, qty) {
    if (!pid || qty <= 0) return;
    S.pantry = S.pantry || {};
    S.pantry[pid] = round1((Number(S.pantry[pid]) || 0) + qty);
  }

  function consumeFromPantry(pid, qty) {
    if (!pid || qty <= 0 || !S.pantry) return;
    const cur = Number(S.pantry[pid]) || 0;
    if (cur <= 0) return;
    const left = round1(cur - qty);
    if (left <= 0) delete S.pantry[pid];
    else S.pantry[pid] = left;
  }

  function renderPantry() {
    const card = $("pantry-card");
    const box = $("pantry-list");
    box.textContent = "";
    const items = Object.entries(S.pantry || {}).filter(([pid, qty]) => S.products[pid] && Number(qty) > 0);
    card.hidden = items.length === 0;
    if (!items.length) return;

    for (const [pid, qty] of items) {
      const p = S.products[pid];
      const useBtn = el("button", {
        class: "pantry-use",
        type: "button",
        text: p.name + " · ост. " + qty,
        onclick: () => openEntryForm(pid, "home")
      });
      const delBtn = el("button", {
        class: "pantry-del",
        type: "button",
        "aria-label": "Убрать из дома " + p.name,
        text: "×",
        onclick: () => {
          delete S.pantry[pid];
          saveState();
          renderAll();
        }
      });
      box.append(el("span", { class: "pantry-chip" }, useBtn, delBtn));
    }
  }

  let activeProdId = null;

  function renderQuickGrid() {
    const q = ($("food-search").value || "").trim().toLowerCase();
    const freq = freqMap(14);
    const list = productList()
      .filter((p) => !q || p.name.toLowerCase().includes(q))
      .sort((a, b) => (freq[b.id] || 0) - (freq[a.id] || 0) || Number(!!b.fav) - Number(!!a.fav) || a.name.localeCompare(b.name));

    const showList = q ? list.slice(0, 12) : list.slice(0, 9);
    const grid = $("quick-grid");
    grid.textContent = "";
    $("quick-empty").hidden = showList.length > 0;

    for (const p of showList) {
      const bp = bestPriceFor(p, "__any__", true);
      const pTxt = bp ? (bp.isEst ? "~" : "") + Math.round(bp.price) + "₽" : "—";
      grid.append(
        el(
          "button",
          {
            class: "qbtn",
            type: "button",
            onclick: () => openEntryForm(p.id)
          },
          el("span", { class: "qn", text: p.name }),
          el("span", { class: "qm", text: p.kcal + " ккал · " + pTxt })
        )
      );
    }
  }

  $("food-search").addEventListener("input", renderQuickGrid);

  let priceTouched = false;
  function updateEntryFormPrice() {
    const p = S.products[activeProdId];
    if (!p) return;
    const mode = $("ef-mode").value;
    $("ef-eaten-wrap").hidden = mode !== "split";
    $("ef-price-wrap").hidden = mode === "home";
    $("ef-qty-label").textContent = mode === "split" ? "Купил всего (шт / пачек / стаканов)" : "Сколько (шт / пачек / стаканов)";

    const qty = Math.max(0.5, Number($("ef-qty").value) || 1);
    const st = $("ef-store").value;

    if (mode !== "home" && !priceTouched) {
      const sp = (p.storePrices || {})[st];
      const unitP = sp != null && sp > 0 ? Number(sp) : Number(p.estPrice) || 0;
      $("ef-price").value = unitP > 0 ? String(Math.round(unitP * qty)) : "";
    }

    const rub = mode === "home" ? 0 : Math.round(Number($("ef-price").value) || 0);
    const unitCalc = qty > 0 && rub > 0 ? round1(rub / qty) : 0;

    if (mode === "split") {
      const eaten = Math.max(0, Math.min(qty, Number($("ef-eaten").value) || 0));
      const left = round1(qty - eaten);
      const eatenKcal = Math.round(p.kcal * eaten);
      const eatenProt = round1(p.protein * eaten);
      $("ef-hint").textContent =
        "В расходы: " + rub + " ₽" + (unitCalc ? " (" + unitCalc + " ₽/шт)" : "") +
        " · В съеденное: " + eaten + " (" + eatenKcal + " ккал, б " + eatenProt + "г)" +
        " · Останется дома: " + left;
    } else if (mode === "home") {
      const totKcal = Math.round(p.kcal * qty);
      const totProt = round1(p.protein * qty);
      const curHome = Number((S.pantry || {})[p.id]) || 0;
      const homeNote = curHome > 0 ? " · Дома сейчас: " + curHome + " → останется: " + Math.max(0, round1(curHome - qty)) : "";
      $("ef-hint").textContent = "Запишет: " + totKcal + " ккал, белок " + totProt + " г, 0 ₽" + homeNote;
    } else {
      const totKcal = Math.round(p.kcal * qty);
      const totProt = round1(p.protein * qty);
      $("ef-hint").textContent = "Запишет: " + totKcal + " ккал, белок " + totProt + " г, " + rub + " ₽";
    }
  }

  function openEntryForm(pid, defaultMode) {
    const p = S.products[pid];
    if (!p) return;
    activeProdId = pid;
    priceTouched = false;
    $("noforce-box").hidden = true;
    $("buy-box").hidden = true;
    $("entry-form").hidden = false;
    $("ef-title").textContent = p.name;
    $("ef-meta").textContent = p.unit + " → " + p.kcal + " ккал · белок " + p.protein + " г";
    $("ef-qty").value = "1";
    $("ef-eaten").value = "0";
    $("ef-mode").value = defaultMode || "buy_eat";
    fillStoreSelect($("ef-store"), false);
    updateEntryFormPrice();
  }

  $("ef-close").addEventListener("click", () => {
    $("entry-form").hidden = true;
    activeProdId = null;
  });
  $("ef-qty").addEventListener("input", updateEntryFormPrice);
  $("ef-eaten").addEventListener("input", updateEntryFormPrice);
  $("ef-mode").addEventListener("change", () => {
    const p = S.products[activeProdId];
    if (p && $("ef-mode").value === "split" && Number($("ef-qty").value) === 1 && p.packSize > 1) {
      $("ef-qty").value = String(p.packSize);
      priceTouched = false;
    }
    updateEntryFormPrice();
  });
  $("ef-store").addEventListener("change", () => {
    priceTouched = false;
    updateEntryFormPrice();
  });
  $("ef-price").addEventListener("input", () => {
    priceTouched = true;
    updateEntryFormPrice();
  });

  document.querySelectorAll("#entry-form [data-q]").forEach((btn) =>
    btn.addEventListener("click", () => {
      $("ef-qty").value = btn.dataset.q;
      updateEntryFormPrice();
    })
  );

  document.querySelectorAll("#entry-form [data-eat]").forEach((btn) =>
    btn.addEventListener("click", () => {
      $("ef-eaten").value = btn.dataset.eat;
      updateEntryFormPrice();
    })
  );

  $("entry-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const p = S.products[activeProdId];
    if (!p) return;
    const qty = Math.max(0.5, Number($("ef-qty").value) || 1);
    const mode = $("ef-mode").value;
    const store = $("ef-store").value || S.stores[0];
    const rub = mode === "home" ? 0 : Math.max(0, Math.round(Number($("ef-price").value) || 0));

    if (mode !== "home" && rub > 0) {
      p.storePrices = p.storePrices || {};
      p.storePrices[store] = round1(rub / qty);
    }

    const k = todayK();
    const d = getDay(k);

    if (mode === "split") {
      const eaten = Math.max(0, Math.min(qty, Number($("ef-eaten").value) || 0));
      const left = round1(qty - eaten);

      d.entries.push({
        id: "e" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
        ts: new Date().toISOString(),
        productId: p.id,
        name: p.name + " ×" + qty + " (купил)",
        qty,
        kcal: 0,
        protein: 0,
        rub,
        store,
        group: p.group,
        mode: "stock"
      });

      if (eaten > 0) {
        d.entries.push({
          id: "e" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
          ts: new Date().toISOString(),
          productId: p.id,
          name: p.name + " ×" + eaten + " (из покупки)",
          qty: eaten,
          kcal: Math.round(p.kcal * eaten),
          protein: round1(p.protein * eaten),
          rub: 0,
          store: "",
          group: p.group,
          mode: "home"
        });
      }

      if (left > 0) addToPantry(p.id, left);
      putDay(k, d);
      $("entry-form").hidden = true;
      activeProdId = null;
      toast("Куплено " + qty + ", съедено " + eaten + ", дома осталось " + left);
      renderAll();
      return;
    }

    if (mode === "home") consumeFromPantry(p.id, qty);

    d.entries.push({
      id: "e" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      ts: new Date().toISOString(),
      productId: p.id,
      name: p.name + " ×" + qty + (mode === "home" ? " (из дома)" : ""),
      qty,
      kcal: Math.round(p.kcal * qty),
      protein: round1(p.protein * qty),
      rub,
      store: mode === "home" ? "" : store,
      group: p.group,
      mode
    });
    putDay(k, d);
    $("entry-form").hidden = true;
    activeProdId = null;
    toast("Записано: " + p.name);
    renderAll();
  });

  // Нет сил / На глаз
  $("noforce-btn").addEventListener("click", () => {
    const show = $("noforce-box").hidden;
    $("entry-form").hidden = true;
    $("buy-box").hidden = true;
    $("noforce-box").hidden = !show;
    if (show) fillStoreSelect($("noforce-store"), false);
  });

  document.querySelectorAll(".nf-btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      const kcal = Number(btn.dataset.kcal) || 0;
      const protein = Number(btn.dataset.protein) || 0;
      const group = btn.dataset.group || "carb";
      const label = btn.dataset.label || "На глаз";
      const rub = Math.max(0, Math.round(Number($("noforce-price").value) || 0));
      const store = rub > 0 ? $("noforce-store").value : "";

      const k = todayK();
      const d = getDay(k);
      d.entries.push({
        id: "e" + Date.now().toString(36),
        ts: new Date().toISOString(),
        productId: "",
        name: label,
        qty: 1,
        kcal,
        protein,
        rub,
        store,
        group,
        mode: "quick"
      });
      putDay(k, d);
      $("noforce-price").value = "";
      $("noforce-box").hidden = true;
      toast("Записано: " + label);
      renderAll();
    })
  );

  // Закупка в запас
  function fillBuySelect() {
    const sel = $("buy-prod");
    const prev = sel.value;
    sel.textContent = "";
    for (const p of productList().sort((a, b) => a.name.localeCompare(b.name))) {
      sel.append(el("option", { value: p.id, text: p.name + " (" + p.unit + ")" }));
    }
    if (prev && S.products[prev]) sel.value = prev;
  }

  $("buy-btn").addEventListener("click", () => {
    const show = $("buy-box").hidden;
    $("entry-form").hidden = true;
    $("noforce-box").hidden = true;
    $("buy-box").hidden = !show;
    if (show) {
      fillBuySelect();
      fillStoreSelect($("buy-store"), false);
      const p = S.products[$("buy-prod").value];
      if (p) $("buy-qty").value = String(p.packSize || 1);
    }
  });

  $("buy-prod").addEventListener("change", () => {
    const p = S.products[$("buy-prod").value];
    if (p) $("buy-qty").value = String(p.packSize || 1);
  });

  $("buy-save").addEventListener("click", () => {
    const p = S.products[$("buy-prod").value];
    const qty = Math.max(1, Number($("buy-qty").value) || 1);
    const store = $("buy-store").value || S.stores[0];
    const rub = Math.max(0, Math.round(Number($("buy-price").value) || 0));
    if (!p || rub <= 0) {
      toast("Укажи сумму в рублях");
      return;
    }
    p.storePrices = p.storePrices || {};
    p.storePrices[store] = round1(rub / qty);
    addToPantry(p.id, qty);

    const k = todayK();
    const d = getDay(k);
    d.entries.push({
      id: "e" + Date.now().toString(36),
      ts: new Date().toISOString(),
      productId: p.id,
      name: p.name + " ×" + qty + " (в запас)",
      qty,
      kcal: 0,
      protein: 0,
      rub,
      store,
      group: p.group,
      mode: "stock"
    });
    putDay(k, d);
    $("buy-price").value = "";
    $("buy-box").hidden = true;
    toast("Цена обновлена: " + round1(rub / qty) + " ₽ за " + p.unit);
    renderAll();
  });

  // ---------- Анти-срыв (таймер 5:00) ----------
  let urgeTimerId = null;
  let urgeSec = 300;

  function updateUrgeClock() {
    const m = Math.floor(urgeSec / 60);
    const s = urgeSec % 60;
    $("urge-timer").textContent = pad(m) + ":" + pad(s);
  }

  function startUrgeTimer() {
    clearInterval(urgeTimerId);
    urgeSec = 300;
    updateUrgeClock();
    $("urge-advice").textContent = "Подожди 5 минут, выпей стакан воды или чая. Что сейчас происходит на самом деле?";
    urgeTimerId = setInterval(() => {
      urgeSec--;
      if (urgeSec <= 0) {
        clearInterval(urgeTimerId);
        urgeTimerId = null;
        $("urge-timer").textContent = "00:00";
        $("urge-advice").textContent = "5 минут прошли! Если тяга осталась — выбери что-то с белком или запиши сладкое без чувства вины.";
      } else {
        updateUrgeClock();
      }
    }, 1000);
  }

  $("urge-btn").addEventListener("click", () => {
    const box = $("urge-box");
    box.hidden = !box.hidden;
    if (!box.hidden) startUrgeTimer();
    else {
      clearInterval(urgeTimerId);
      urgeTimerId = null;
    }
  });

  $("urge-reset").addEventListener("click", () => {
    clearInterval(urgeTimerId);
    urgeTimerId = null;
    $("urge-box").hidden = true;
  });

  document.querySelectorAll("#urge-triggers [data-trig]").forEach((btn) =>
    btn.addEventListener("click", () => {
      S.urges.push({ date: todayK(), ts: new Date().toISOString(), reason: btn.dataset.trig });
      saveState();
      toast("Причина отмечена: " + btn.dataset.trig);
      clearInterval(urgeTimerId);
      urgeTimerId = null;
      $("urge-box").hidden = true;
      renderAll();
    })
  );

  // ---------- Раздельные ленты: Съел и Купил, заметки, 14 дней ----------
  function makeLogRow(e, subText) {
    const del = el("button", { class: "linkbtn", type: "button", text: "удалить" });
    del.addEventListener("click", () => {
      if (del.dataset.arm) {
        const cur = getDay(todayK());
        cur.entries = cur.entries.filter((x) => x.id !== e.id);
        putDay(todayK(), cur);
        renderAll();
      } else {
        del.dataset.arm = "1";
        del.textContent = "точно?";
        setTimeout(() => {
          delete del.dataset.arm;
          del.textContent = "удалить";
        }, 4000);
      }
    });
    return el(
      "li",
      null,
      el("span", null, el("strong", { text: e.name }), el("br"), el("span", { class: "small muted num", text: subText })),
      del
    );
  }

  function renderTodayLists() {
    const t = todayK();
    const d = getDay(t);
    const tot = dayTotals(t);
    $("today-count").textContent = d.entries.length + " зап.";
    $("eaten-sum").textContent = tot.kcal + " ккал · белок " + tot.protein + " г";
    $("bought-sum").textContent = fmtRub(tot.rub);

    const ulEaten = $("today-eaten");
    ulEaten.textContent = "";
    const eaten = d.entries.filter((e) => e.mode !== "stock").slice().reverse();
    if (!eaten.length) {
      ulEaten.append(el("li", { class: "muted" }, "Ещё ничего не записано в съеденное."));
    } else {
      for (const e of eaten) {
        const sub = [e.kcal + " ккал", e.protein ? "б " + e.protein + "г" : null, e.mode === "home" ? "из дома (0 ₽)" : null]
          .filter(Boolean)
          .join(" · ");
        ulEaten.append(makeLogRow(e, sub));
      }
    }

    const ulBought = $("today-bought");
    ulBought.textContent = "";
    const bought = d.entries.filter((e) => e.mode === "stock" || (Number(e.rub) || 0) > 0).slice().reverse();
    if (!bought.length) {
      ulBought.append(el("li", { class: "muted" }, "Покупок за сегодня нет."));
    } else {
      for (const e of bought) {
        const sub = [(e.rub || 0) + " ₽", e.store || null, e.mode === "stock" ? "в запас (дома)" : "сразу съел"]
          .filter(Boolean)
          .join(" · ");
        ulBought.append(makeLogRow(e, sub));
      }
    }
  }

  function renderNote() {
    const t = todayK();
    const nt = $("note");
    const d = getDay(t);
    const sun = parse(t).getDay() === 0;
    $("note-label").textContent = sun ? "Наблюдение дня · воскресный обзор" : "Наблюдение дня";
    if (nt.dataset.day !== t) {
      nt.dataset.day = t;
      delete nt.dataset.dirty;
      nt.value = d.note || "";
      $("note-saved").textContent = "";
    } else if (document.activeElement !== nt && !nt.dataset.dirty) {
      nt.value = d.note || "";
    }
  }

  const saveNote = debounce(() => {
    const nt = $("note");
    const k = nt.dataset.day || todayK();
    const d = getDay(k);
    const v = nt.value;
    if ((d.note || "") !== v) {
      d.note = v;
      putDay(k, d);
      $("note-saved").textContent = "Сохранено";
    }
    delete nt.dataset.dirty;
  }, 700);

  $("note").addEventListener("input", (e) => {
    e.target.dataset.dirty = "1";
    $("note-saved").textContent = "Сохраняю…";
    saveNote();
  });

  function renderStrip() {
    const s = $("strip");
    s.textContent = "";
    const t = todayK();
    for (let i = 13; i >= 0; i--) {
      const k = add(t, -i);
      const dn = dayHonest(k);
      const star = dayInTarget(k);
      s.append(
        el(
          "div",
          { class: "d", title: human(k) + (dn ? ": записан" : "") },
          el("div", { class: "c" + (dn ? " y" : "") + (k === t ? " t" : ""), text: star ? "★" : "" }),
          el("span", { text: WD[parse(k).getDay()] })
        )
      );
    }
  }

  // ---------- ВКЛАДКА «ПРОДУКТЫ» ----------
  let prodFilter = "all";

  function renderProductsTab() {
    fillStoreSelect($("np-store"), false);

    const fBox = $("prod-filters");
    fBox.textContent = "";
    [
      ["all", "Все"],
      ["priced", "Мои цены"],
      ["protein", "Белок"],
      ["veg_fruit", "Овощи/фрукты"],
      ["carb", "Гарнир/хлеб"],
      ["snack", "Перекус"]
    ].forEach(([k, label]) =>
      fBox.append(
        el(
          "button",
          {
            type: "button",
            "aria-pressed": String(prodFilter === k),
            onclick: () => {
              prodFilter = k;
              renderProductsTab();
            }
          },
          label
        )
      )
    );

    const q = ($("prod-search").value || "").trim().toLowerCase();
    const list = productList()
      .filter((p) => !q || p.name.toLowerCase().includes(q))
      .filter((p) => {
        if (prodFilter === "all") return true;
        if (prodFilter === "priced") return hasRealPrice(p);
        return p.group === prodFilter;
      })
      .sort((a, b) => Number(hasRealPrice(b)) - Number(hasRealPrice(a)) || a.name.localeCompare(b.name));

    const box = $("prod-list");
    box.textContent = "";
    if (!list.length) {
      box.append(el("p", { class: "small muted", text: "Ничего не найдено в этом фильтре." }));
      return;
    }

    for (const p of list) {
      const sp = p.storePrices || {};
      const entries = Object.entries(sp).filter(([, v]) => Number(v) > 0);
      const minPrice = entries.length ? Math.min(...entries.map(([, v]) => Number(v))) : null;

      const badges = el("div", { class: "price-badges" });
      if (entries.length) {
        entries
          .sort((a, b) => Number(a[1]) - Number(b[1]))
          .forEach(([st, val]) => {
            const isBest = minPrice != null && Number(val) === minPrice && entries.length > 1;
            badges.append(el("span", { class: "pbadge" + (isBest ? " best" : ""), text: st + ": " + val + " ₽" }));
          });
      } else if (p.estPrice > 0) {
        badges.append(el("span", { class: "pbadge", text: "~ориентир: " + p.estPrice + " ₽" }));
      } else {
        badges.append(el("span", { class: "pbadge", text: "цена ещё не задана" }));
      }

      const inlineForm = el("div", { class: "row", hidden: true });
      const stSel = el("select", { style: "flex:1;min-width:105px" });
      fillStoreSelect(stSel, false);
      const qtyInp = el("input", { type: "number", min: "1", step: "1", inputmode: "numeric", value: String(p.packSize || 1), title: "За сколько шт/порций", style: "width:68px" });
      const prInp = el("input", { type: "number", min: "1", step: "0.5", inputmode: "decimal", placeholder: "Сумма ₽", style: "width:105px" });
      const saveBtn = el("button", { class: "btn sm", type: "button", text: "Ок" });
      saveBtn.addEventListener("click", () => {
        const qCnt = Math.max(1, Number(qtyInp.value) || 1);
        const totalSum = round1(prInp.value);
        if (totalSum <= 0) {
          toast("Введи сумму > 0");
          return;
        }
        const unitVal = round1(totalSum / qCnt);
        p.storePrices = p.storePrices || {};
        p.storePrices[stSel.value] = unitVal;
        if (qCnt > 1) p.packSize = qCnt;
        saveState();
        toast("Сохранено: " + p.name + " (" + stSel.value + " — " + unitVal + " ₽/шт)");
        renderAll();
      });
      inlineForm.append(stSel, el("span", { class: "small muted", text: "за" }), qtyInp, el("span", { class: "small muted", text: "шт:" }), prInp, saveBtn);

      const addPriceBtn = el("button", {
        class: "btn ghost sm",
        type: "button",
        text: "+ Цена / Магазин",
        onclick: () => {
          inlineForm.hidden = !inlineForm.hidden;
        }
      });

      box.append(
        el(
          "div",
          { class: "prod-card" },
          el(
            "div",
            { class: "row", style: "justify-content:space-between" },
            el("strong", { text: p.name }),
            el("span", { class: "chip", text: GROUP_LABELS[p.group] || p.group })
          ),
          el("span", { class: "small muted num", text: p.unit + " · " + p.kcal + " ккал · белок " + p.protein + " г" + (p.readyToEat ? " · можно сразу есть" : "") }),
          badges,
          el("div", { class: "row" }, addPriceBtn),
          inlineForm
        )
      );
    }
  }

  $("prod-search").addEventListener("input", renderProductsTab);

  $("np-save").addEventListener("click", () => {
    const name = $("np-name").value.trim();
    const unit = $("np-unit").value.trim() || "1 шт";
    const kcal = Math.max(0, Math.round(Number($("np-kcal").value) || 0));
    const protein = Math.max(0, round1($("np-prot").value));
    const group = $("np-group").value;
    const packSize = Math.max(1, Math.round(Number($("np-pack").value) || 1));
    const readyToEat = $("np-ready").checked;
    const store = $("np-store").value || S.stores[0];
    const price = round1($("np-price").value);

    if (!name) {
      toast("Напиши название продукта");
      return;
    }

    const id = "p_" + Date.now().toString(36);
    const storePrices = {};
    if (price > 0) storePrices[store] = price;

    S.products[id] = {
      id,
      name,
      unit,
      kcal,
      protein,
      group,
      readyToEat,
      packSize,
      estPrice: price > 0 ? price : 0,
      fav: true,
      storePrices
    };
    saveState();

    $("np-name").value = "";
    $("np-kcal").value = "";
    $("np-prot").value = "";
    $("np-price").value = "";
    $("add-prod-details").open = false;
    toast("Продукт добавлен: " + name);
    renderAll();
  });

  // ---------- ВКЛАДКА «НА БЮДЖЕТ» (УМНЫЙ СОВЕТЧИК) ----------
  function buildSmartAdvice(budgetRub, storeFilter, includeEst) {
    const t = todayK();
    const tot = dayTotals(t);
    const cfg = S.settings;
    const kcalTarget = cfg.kcalTarget || 2200;
    const protTarget = cfg.proteinTarget || 100;
    const remKcal = Math.max(250, kcalTarget - tot.kcal);
    const remProt = Math.max(0, round1(protTarget - tot.protein));
    const needVeg = tot.groups.veg_fruit === 0;
    const needProt = tot.groups.protein === 0 || remProt >= 25;
    const hadSnacks = tot.groups.snack > 0;

    // Диагностика того, что съедено сегодня
    const diagLines = [];
    if (tot.entries.filter((e) => e.kcal > 0).length === 0) {
      diagLines.push("Сегодня ты ещё не записывал еду. Лучший первый приём — белок + немного сложных углеводов или овощей, чтобы не захотелось сладкого к вечеру.");
    } else {
      diagLines.push("Сегодня уже съедено: " + tot.kcal + " ккал (остаток ~" + Math.max(0, kcalTarget - tot.kcal) + " ккал) и " + tot.protein + " г белка (до цели " + remProt + " г).");
      if (needProt) diagLines.push("• Маловато белка — следующим лучше взять курицу, творог, яйца, рыбу или кефир.");
      if (needVeg) diagLines.push("• Овощей и фруктов сегодня 0 — добавь помидор, огурец, капусту или мандарин/яблоко для сытости.");
      if (hadSnacks) diagLines.push("• Уже был перекус/сладкое — убираем лишний сахар из подборки, фокус на сытную нормальную еду.");
      if (tot.kcal >= kcalTarget - 200) diagLines.push("• Лимит калорий почти выбран — подбираю лёгкие по ккал, но сытные варианты.");
    }

    // Кандидаты с ценой
    const candidates = [];
    for (const p of productList()) {
      const bp = bestPriceFor(p, storeFilter, includeEst);
      if (!bp || bp.price <= 0 || bp.price > budgetRub) continue;
      candidates.push({ p, price: bp.price, store: bp.store, isEst: bp.isEst });
    }

    function pickBasket(filterFn, scoreFn, allowRepeatToday) {
      let pool = candidates.filter(filterFn);
      if (!allowRepeatToday) {
        const fresh = pool.filter((c) => !tot.eatenIds.has(c.p.id));
        if (fresh.length >= 2) pool = fresh;
      }
      const chosen = [];
      let spent = 0;
      let kcalSum = 0;
      let protSum = 0;
      const usedIds = new Set();

      // Жадная сборка по динамическому приоритету (сначала закрыть дефициты дня)
      for (let step = 0; step < 5; step++) {
        const leftRub = budgetRub - spent;
        const avail = pool.filter((c) => !usedIds.has(c.p.id) && c.price <= leftRub);
        if (!avail.length) break;

        avail.sort((a, b) => scoreFn(b, chosen, kcalSum, protSum, leftRub) - scoreFn(a, chosen, kcalSum, protSum, leftRub));
        const pick = avail[0];
        if (!pick) break;
        chosen.push(pick);
        usedIds.add(pick.p.id);
        spent += pick.price;
        kcalSum += pick.p.kcal;
        protSum += pick.p.protein;
      }
      return {
        items: chosen,
        spent: Math.round(spent),
        change: Math.max(0, Math.round(budgetRub - spent)),
        kcal: Math.round(kcalSum),
        protein: round1(protSum)
      };
    }

    // Корзина 1: Полезно именно под сегодняшний день
    const basketSmart = pickBasket(
      (c) => c.p.group !== "snack",
      (c, chosen, kSum, pSum) => {
        const hasProt = chosen.some((x) => x.p.group === "protein") || !needProt;
        const hasVeg = chosen.some((x) => x.p.group === "veg_fruit") || !needVeg;
        let sc = (c.p.protein * 2.5) / Math.max(10, c.price) * 20;
        if (!hasProt && c.p.group === "protein") sc += 60;
        if (!hasVeg && c.p.group === "veg_fruit") sc += 55;
        if (tot.eatenIds.has(c.p.id)) sc -= 18;
        if (kSum + c.p.kcal > remKcal + 150) sc -= 25;
        if (!c.isEst) sc += 8;
        return sc;
      },
      false
    );

    // Корзина 2: Сытный эконом (максимум белка + сытости на рубль)
    const basketEcon = pickBasket(
      (c) => c.p.group !== "snack" && c.p.group !== "drink",
      (c) => {
        let sc = ((c.p.protein * 4 + c.p.kcal * 0.08) / Math.max(8, c.price)) * 15;
        if (c.p.group === "protein") sc += 15;
        if (!c.isEst) sc += 8;
        return sc;
      },
      true
    );

    // Корзина 3: Без готовки (можно съесть сразу)
    const basketReady = pickBasket(
      (c) => c.p.readyToEat && c.p.group !== "snack",
      (c, chosen) => {
        const hasProt = chosen.some((x) => x.p.group === "protein");
        let sc = (c.p.protein * 2.2) / Math.max(10, c.price) * 20;
        if (!hasProt && c.p.group === "protein") sc += 45;
        if (c.p.group === "veg_fruit") sc += 20;
        if (!c.isEst) sc += 8;
        return sc;
      },
      true
    );

    return {
      diagLines,
      baskets: [
        { title: "🎯 Полезно под твой день", sub: "Добирает то, чего не хватило сегодня", data: basketSmart },
        { title: "💪 Сытный эконом", sub: "Максимум белка и сытости за каждый рубль", data: basketEcon },
        { title: "⚡ Без готовки (сразу съесть)", sub: "Открыл и съел прямо сейчас", data: basketReady }
      ]
    };
  }

  function renderBudgetTab() {
    fillStoreSelect($("adv-store"), true);
    const budgetRub = Math.max(30, Number($("adv-budget").value) || 300);
    const storeFilter = $("adv-store").value || "__any__";
    const includeEst = $("adv-est").checked;

    const res = buildSmartAdvice(budgetRub, storeFilter, includeEst);

    const diag = $("advice-diag");
    diag.textContent = "";
    res.diagLines.forEach((line, idx) =>
      diag.append(el(idx === 0 ? "strong" : "span", { text: line }))
    );

    const box = $("advice-baskets");
    box.textContent = "";

    for (const b of res.baskets) {
      const card = el("div", { class: "basket-card" });
      card.append(
        el("div", { class: "row", style: "justify-content:space-between" }, el("h3", { text: b.title }), el("span", { class: "chip ok", text: b.data.spent + " ₽ (сдача " + b.data.change + " ₽)" })),
        el("span", { class: "small muted", text: b.sub })
      );

      if (!b.data.items.length) {
        card.append(el("p", { class: "small muted", text: "На эту сумму в выбранном магазине нет подходящих продуктов с ценой. Увеличь бюджет или добавь цены в «Продуктах»." }));
      } else {
        const ul = el("ul", { class: "log-list" });
        for (const it of b.data.items) {
          ul.append(
            el(
              "li",
              null,
              el("span", null, el("strong", { text: it.p.name }), " ", el("span", { class: "small muted", text: "(" + it.p.unit + ")" })),
              el("span", { class: "num small", text: (it.isEst ? "~" : "") + Math.round(it.price) + " ₽ · " + it.store })
            )
          );
        }
        const saveBtn = el("button", {
          class: "btn ghost sm",
          type: "button",
          text: "Записать корзину в расходы сегодня",
          onclick: () => {
            const k = todayK();
            const d = getDay(k);
            for (const it of b.data.items) {
              addToPantry(it.p.id, 1);
              d.entries.push({
                id: "e" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
                ts: new Date().toISOString(),
                productId: it.p.id,
                name: it.p.name + " (из совета)",
                qty: 1,
                kcal: 0,
                protein: 0,
                rub: Math.round(it.price),
                store: it.store === "ориентир" ? "" : it.store,
                group: it.p.group,
                mode: "stock"
              });
            }
            putDay(k, d);
            toast("Корзина записана в расходы: " + b.data.spent + " ₽");
            renderAll();
          }
        });
        card.append(
          ul,
          el("span", { class: "small num muted", text: "Итого в корзине: " + b.data.kcal + " ккал · белок " + b.data.protein + " г" }),
          saveBtn
        );
      }
      box.append(card);
    }
  }

  document.querySelectorAll(".bchip").forEach((btn) =>
    btn.addEventListener("click", () => {
      $("adv-budget").value = btn.dataset.val;
      renderBudgetTab();
    })
  );
  $("adv-go").addEventListener("click", renderBudgetTab);
  $("adv-store").addEventListener("change", renderBudgetTab);
  $("adv-est").addEventListener("change", renderBudgetTab);

  // ---------- ВКЛАДКА «ИТОГИ И НАСТРОЙКИ» ----------
  let statsDays = 7;

  function renderStatsTab() {
    $("st-7").className = "btn sm " + (statsDays === 7 ? "" : "ghost");
    $("st-30").className = "btn sm " + (statsDays === 30 ? "" : "ghost");

    const t = todayK();
    let loggedDays = 0;
    let stepsDays = 0;
    let sumKcal = 0;
    let sumProt = 0;
    let sumSteps = 0;
    let sumRub = 0;
    let sumSnackRub = 0;
    let sumSnackKcal = 0;
    const foodFreq = {};

    for (let i = 0; i < statsDays; i++) {
      const k = add(t, -i);
      const tot = dayTotals(k);
      const hasFood = tot.entries.some((e) => (Number(e.kcal) || 0) > 0);
      if (hasFood) {
        loggedDays++;
        sumKcal += tot.kcal;
        sumProt += tot.protein;
      }
      if (tot.steps > 0) {
        stepsDays++;
        sumSteps += tot.steps;
      }
      sumRub += tot.rub;
      sumSnackRub += tot.snackRub;
      sumSnackKcal += tot.snackKcal;
      for (const e of tot.entries) {
        if ((Number(e.kcal) || 0) > 0) {
          const cleanName = String(e.name || "").split(" ×")[0].split(" (")[0];
          foodFreq[cleanName] = (foodFreq[cleanName] || 0) + 1;
        }
      }
    }

    const avgKcal = loggedDays ? Math.round(sumKcal / loggedDays) : 0;
    const avgProt = loggedDays ? round1(sumProt / loggedDays) : 0;
    const avgSteps = stepsDays ? Math.round(sumSteps / stepsDays) : 0;

    const grid = $("st-cards");
    grid.textContent = "";
    [
      [avgKcal + " ккал", "среднее в день (" + loggedDays + " дн.)"],
      [avgProt + " г", "средний белок / день"],
      [fmtRub(sumRub), "потрачено за " + statsDays + " дн."],
      [sumSnackRub + " ₽ / " + sumSnackKcal + " ккал", "на перекусы и сладкое"],
      [avgSteps + "", "средние шаги / день"],
      [streak() + " дн.", "текущая честная цепочка"]
    ].forEach(([val, lab]) =>
      grid.append(el("div", { class: "stat-box" }, el("span", { class: "sv", text: val }), el("span", { class: "sl", text: lab })))
    );

    const tf = $("st-top-foods");
    tf.textContent = "";
    const topF = Object.entries(foodFreq).sort((a, b) => b[1] - a[1]).slice(0, 5);
    if (!topF.length) tf.append(el("li", { class: "muted", text: "Пока мало данных." }));
    else topF.forEach(([nm, cnt]) => tf.append(el("li", null, el("span", { text: nm }), el("span", { class: "num", text: cnt + " раз" }))));

    const trBox = $("st-triggers");
    trBox.textContent = "";
    const cutoff = add(t, -(statsDays - 1));
    const trigCnt = {};
    for (const u of S.urges) {
      if ((u.date || "") >= cutoff) trigCnt[u.reason] = (trigCnt[u.reason] || 0) + 1;
    }
    const topTr = Object.entries(trigCnt).sort((a, b) => b[1] - a[1]);
    if (!topTr.length) trBox.append(el("li", { class: "muted", text: "Срывов и тяги за период не отмечено." }));
    else topTr.forEach(([r, cnt]) => trBox.append(el("li", null, el("span", { text: r }), el("span", { class: "num", text: cnt + " раз" }))));

    // Замеры
    const ml = $("meas-list");
    ml.textContent = "";
    const recentMeas = S.measurements.slice().reverse().slice(0, 6);
    if (!recentMeas.length) ml.append(el("li", { class: "muted", text: "Замеров пока нет." }));
    else {
      recentMeas.forEach((m) => {
        const parts = [];
        if (m.weight) parts.push(m.weight + " кг");
        if (m.waist) parts.push("талия " + m.waist + " см");
        ml.append(el("li", null, el("span", { class: "num small", text: human(m.date) }), el("strong", { text: parts.join(" · ") })));
      });
    }

    // Настройки
    $("cfg-mode").value = S.settings.mode || "observe";
    $("cfg-kcal").value = String(S.settings.kcalTarget || 2200);
    $("cfg-prot").value = String(S.settings.proteinTarget || 100);
    $("cfg-steps").value = String(S.settings.stepsTarget || 6000);

    const sl = $("store-list");
    sl.textContent = "";
    S.stores.forEach((st) => {
      const chip = el("span", { class: "chip", text: st + " " });
      if (S.stores.length > 1) {
        const x = el("button", {
          class: "linkbtn",
          type: "button",
          text: "×",
          onclick: () => {
            S.stores = S.stores.filter((v) => v !== st);
            saveState();
            renderAll();
          }
        });
        chip.append(x);
      }
      sl.append(chip);
    });

    if (document.activeElement !== $("gh-owner")) $("gh-owner").value = ghConf.owner || "FaridRomelo";
    if (document.activeElement !== $("gh-repo")) $("gh-repo").value = ghConf.repo || "english-tracker-data";
    if (document.activeElement !== $("gh-token")) $("gh-token").value = ghConf.token || "";
  }

  $("st-7").addEventListener("click", () => { statsDays = 7; renderStatsTab(); });
  $("st-30").addEventListener("click", () => { statsDays = 30; renderStatsTab(); });

  $("meas-save").addEventListener("click", () => {
    const w = round1($("meas-weight").value);
    const wst = round1($("meas-waist").value);
    if (w <= 0 && wst <= 0) {
      toast("Укажи вес или талию");
      return;
    }
    S.measurements.push({
      date: todayK(),
      weight: w > 0 ? w : null,
      waist: wst > 0 ? wst : null
    });
    saveState();
    $("meas-weight").value = "";
    $("meas-waist").value = "";
    toast("Замер сохранён");
    renderStatsTab();
  });

  $("cfg-save").addEventListener("click", () => {
    S.settings.mode = $("cfg-mode").value;
    S.settings.kcalTarget = Math.max(1200, Math.round(Number($("cfg-kcal").value) || 2200));
    S.settings.proteinTarget = Math.max(40, Math.round(Number($("cfg-prot").value) || 100));
    S.settings.stepsTarget = Math.max(1000, Math.round(Number($("cfg-steps").value) || 6000));
    saveState();
    toast("Настройки сохранены");
    renderAll();
  });

  $("store-add").addEventListener("click", () => {
    const nm = $("store-new").value.trim();
    if (!nm) return;
    if (!S.stores.includes(nm)) {
      S.stores.push(nm);
      saveState();
      toast("Магазин добавлен: " + nm);
    }
    $("store-new").value = "";
    renderAll();
  });

  $("gh-save").addEventListener("click", () => {
    ghConf = {
      owner: $("gh-owner").value.trim() || "FaridRomelo",
      repo: $("gh-repo").value.trim() || "english-tracker-data",
      token: $("gh-token").value.trim()
    };
    ls.set(GH_KEY, ghConf);
    if (!ghConf.token) {
      toast("Вставь токен GitHub");
      return;
    }
    syncFromGitHub(false);
  });

  $("gh-pull").addEventListener("click", () => {
    if (!hasGh()) {
      toast("Сначала заполни настройки GitHub и токен");
      return;
    }
    syncFromGitHub(true);
  });

  $("gh-off").addEventListener("click", () => {
    ghConf.token = "";
    ghSha = null;
    ls.set(GH_KEY, ghConf);
    $("gh-token").value = "";
    setSyncLabel("Локально на устройстве", "");
    toast("Синхронизация отключена");
  });

  $("exp-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(S, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = el("a", { href: url, download: "food-data-" + todayK() + ".json" });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  $("imp-json").addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      S = normalizeState(parsed);
      saveState();
      renderAll();
      toast("Резервная копия загружена");
    } catch (err) {
      toast("Ошибка чтения JSON файла");
    } finally {
      e.target.value = "";
    }
  });

  function applyTheme(t) {
    if (t === "light" || t === "dark") document.documentElement.setAttribute("data-theme", t);
    else document.documentElement.removeAttribute("data-theme");
  }
  const savedTheme = ls.get(THEME_KEY, "auto");
  applyTheme(savedTheme);
  $("theme-sel").value = savedTheme;
  $("theme-sel").addEventListener("change", () => {
    const t = $("theme-sel").value;
    ls.set(THEME_KEY, t);
    applyTheme(t);
  });

  // ---------- запуск ----------
  function renderAll() {
    renderHero();
    renderDayState();
    renderSteps();
    renderPantry();
    renderQuickGrid();
    renderTodayLists();
    renderNote();
    renderStrip();
    if (tab === "products") renderProductsTab();
    if (tab === "budget") renderBudgetTab();
    if (tab === "stats") renderStatsTab();
  }

  showTab(tab);
  renderAll();
  setSyncLabel(hasGh() ? "Проверяю GitHub…" : "Локально на устройстве", "");

  if (hasGh()) syncFromGitHub(false);

  let lastToday = todayK();
  setInterval(() => {
    const t = todayK();
    if (t !== lastToday) {
      lastToday = t;
      renderAll();
    }
  }, 60000);

  if ("serviceWorker" in navigator) {
    try {
      navigator.serviceWorker.register("./sw.js").catch(() => null);
    } catch (e) {}
  }
})();
