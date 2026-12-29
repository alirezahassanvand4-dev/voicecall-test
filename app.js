// آیدی کوتاه: فقط ۸ حرف اول آیدی بلند نمایش داده می‌شود
function shortId(id) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(id) ? id.slice(0, 8) : id;
}
async function findUser(id, sb) {
  if (/^[0-9a-f]{8}$/i.test(id)) {
    const p = id.toLowerCase();
    const u = await sb(`vc_profiles?id=gte.${p}-0000-0000-0000-000000000000&id=lte.${p}-ffff-ffff-ffff-ffffffffffff&limit=2`);
    if (u.length === 1) return u;
  }
  return sb(`vc_profiles?id=eq.${encodeURIComponent(id)}`);
}
(() => {
  // src/app/01-config.ts
  var CONFIG;
  var $;
  var I;
  function __init() {
    ;
    CONFIG = {
      AUTH_SUPABASE_URL: "https://xnfzmgoudvivewhjlaoq.supabase.co",
      AUTH_SUPABASE_KEY: "sb_publishable_nMbbxp6tX5S_0k3Fc-PbOA_L5DGQWTb",
      LIVEKIT_URL: "wss://voicechat-hc37jwju.livekit.cloud",
      // مثال: wss://your-project.livekit.cloud
      SECURE_WRITES: true,
      SB_URL: "https://pkipuwkmmzvilhncbeqc.supabase.co",
      SB_KEY: "sb_publishable_ZtrpufGPAIMPF5Og9kjV_Q_XEeiPDjb",
      // کلید anon/publishable سوپابیس
      YT_KEY: "AIzaSyBwH0RuluB0o_8g-PHP8P0B6mHNzcWlskM",
      // کلید YouTube Data API برای جستجوی نامی
      YT_PROXY: "https://pkipuwkmmzvilhncbeqc.supabase.co/functions/v1/yt-search",
      // تابع واسطه Supabase برای جستجوی یوتیوب
      AP_PROXY: "https://pkipuwkmmzvilhncbeqc.supabase.co/functions/v1/aparat",
      // تابع واسطه Supabase برای آپارات
      TG_LINK: "https://t.me/Electronil6bot",
      // لینک مینی‌اپ تلگرام
      OPEN_IN_TG: false,
      // اگر TG_LINK پر باشد، کسی که از مرورگر بیاید به تلگرام فرستاده می‌شود
      OWNER_TG: "Electronil6",
      // یوزرنیم تلگرام مالک (بدون @)
      OWNER_ID: "",
      // آیدی تو (از بالای تب اتاق خصوصی) برای تأیید تم‌ها
      APP_NAME: "ROYAL",
      // اسم برنامه را اینجا عوض کن
      SUPPORT: "https://t.me/Electronil6"
      // لینک پشتیبانی، مثل https://t.me/xxxx
    };
    ;
    $ = (s) => document.querySelector(s);
    ;
    I = {
      pub: '<svg viewBox="0 0 32 32"><circle cx="9" cy="11" r="3.2" opacity=".55"/><path d="M2.5 23c0-4 3-6 6.5-6s4 .6 4 .6-2.6 2-2.6 5.4z" opacity=".55"/><circle cx="23" cy="11" r="3.2" opacity=".55"/><path d="M29.5 23c0-4-3-6-6.5-6s-4 .6-4 .6 2.6 2 2.6 5.4z" opacity=".55"/><circle cx="16" cy="10" r="4.6"/><path d="M7 27c0-5.6 3.8-8.4 9-8.4s9 2.8 9 8.4z"/></svg>',
      prv: '<svg viewBox="0 0 32 32"><circle cx="16" cy="10" r="5.2"/><path d="M6 28c0-6.4 4.2-9.6 10-9.6s10 3.2 10 9.6z"/></svg>',
      game: '<svg viewBox="0 0 32 32"><path d="M7 11h18a4 4 0 0 1 3.8 5l-2 7a3 3 0 0 1-5.2 1.1L18 20h-4l-3.6 4.1A3 3 0 0 1 5.2 23l-2-7A4 4 0 0 1 7 11Z"/><path d="M9 15v6m-3-3h6m9-2h.1m3 4h.1" fill="none" stroke="#0a0a0a" stroke-width="2" stroke-linecap="round"/></svg>',
      set: '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="10.5" fill="none" stroke="currentColor" stroke-width="4" stroke-dasharray="4.12 4.12" transform="rotate(-11 16 16)"/><circle cx="16" cy="16" r="8.4"/><circle cx="16" cy="16" r="3.6" fill="#0a0a0a"/></svg>',
      mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 10.5v1a7 7 0 0014 0v-1M12 18v3M9 21h6"/><path class="slash" d="M4 4l16 16"/></svg>',
      out: '<svg viewBox="0 0 24 24"><path d="M10 4H5v16h5M16 8l4 4-4 4M20 12H9"/></svg>',
      hand: '<svg viewBox="0 0 24 24"><path d="M8 13V6a1.5 1.5 0 013 0v5M11 11V4.5a1.5 1.5 0 013 0V11M14 11V6a1.5 1.5 0 013 0v7M8 13l-1.6-2a1.5 1.5 0 00-2.4 1.8L7 18a5 5 0 004 3h2a5 5 0 005-5v-3"/></svg>',
      chat: '<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>',
      dice: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="9" cy="9" r="1.2" fill="#fff"/><circle cx="12" cy="12" r="1.2" fill="#fff"/><circle cx="15" cy="15" r="1.2" fill="#fff"/></svg>',
      menu: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
      cam: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/></svg>',
      send: '<svg viewBox="0 0 24 24"><path d="M3 11l18-8-8 18-2-8z"/></svg>',
      chatClose: '<svg viewBox="0 0 24 24"><path d="M14.5 5L7.5 12l7 7M8 12h12"/></svg>',
      down: '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',
      pen: '<svg viewBox="0 0 24 24"><path d="M4 20l1-4L16 5l3 3L8 19z"/></svg>'
    };
  }
  Object.defineProperty(globalThis, "CONFIG", { configurable: true, get: () => CONFIG });
  Object.defineProperty(globalThis, "$", { configurable: true, get: () => $ });
  Object.defineProperty(globalThis, "I", { configurable: true, get: () => I });

  // src/app/02-storage.ts
  var S;
  var save;
  function __init2() {
    ;
    S = { name: "", photo: "", id: "", legacyId: "", tab: "pub", sub: "in", act: [], cam: "", inv: [], out: [], rooms: { invited: [], history: [] }, contacts: [] };
    try {
      Object.assign(S, JSON.parse(localStorage.getItem("vc") || "{}"));
    } catch (e) {
    }
    if (!S.id) {
      S.id = "u" + Math.random().toString(36).slice(2, 8);
    }
    if (!S.name) S.name = "کاربر " + S.id.slice(1, 5);
    ;
    save = () => {
      try {
        localStorage.setItem("vc", JSON.stringify(S));
      } catch (e) {
      }
    };
    if (S.app === "ویسکال") delete S.app;
  }
  Object.defineProperty(globalThis, "S", { configurable: true, get: () => S, set: (v) => {
    S = v;
  } });
  Object.defineProperty(globalThis, "save", { configurable: true, get: () => save });

  // src/app/09-camera.ts
  function tile(id, name, track) {
    let t = document.getElementById("t-" + id);
    if (!t) {
      if ($("#cams").children.length >= 6) return;
      t = document.createElement("div");
      t.id = "t-" + id;
      t.className = "tile";
      t.onclick = () => bigT(t);
      $("#cams").append(t);
    }
    t.innerHTML = "";
    const v = track.attach();
    v.muted = true;
    v.autoplay = true;
    v.setAttribute("playsinline", "");
    t.append(v);
    const n = document.createElement("span");
    n.textContent = name;
    t.append(n);
    cams();
  }
  function untile(id) {
    const t = document.getElementById("t-" + id);
    t && t.remove();
    cams();
  }
  function cams() {
    const c = $("#cams");
    if (c) c.className = c.children.length > 1 ? "multi" : "";
  }
  function bigT(t) {
    const on = t.classList.contains("big");
    document.querySelectorAll(".tile.big").forEach((x) => x.classList.remove("big"));
    if (!on) {
      t.style.setProperty("--bt", $("#sb").getBoundingClientRect().bottom + 8 + "px");
      t.classList.add("big");
    }
  }
  function camAsk() {
    dlg(`<p>${R.cam ? "دوربین بسته شود؟" : "دوربین باز شود؟"}</p>`, [["خیر", "g"], ["بله", "", async () => {
      await camera();
      const k = $("#bk");
      k && k.classList.toggle("on", R.cam);
    }]]);
  }
  async function camera(b) {
    if (!R.lk) return toast("اتصال LiveKit برقرار نیست");
    if (!R.cam && R.cur && R.cur.k == "f") return toast("ابتدا فیلم را ببندید");
    try {
      await R.lk.localParticipant.setCameraEnabled(!R.cam);
      R.cam = !R.cam;
      if (b) b.textContent = R.cam ? "بستن" : "باز کردن";
      const pb = R.lk.localParticipant.getTrackPublication("camera");
      if (R.cam && pb && pb.track) tile(S.id, S.name, pb.track);
      else untile(S.id);
    } catch (e) {
      toast("دسترسی به دوربین ممکن نشد");
    }
  }
  function __init3() {
  }
  Object.defineProperty(globalThis, "tile", { configurable: true, get: () => tile, set: (v) => {
    tile = v;
  } });
  Object.defineProperty(globalThis, "untile", { configurable: true, get: () => untile, set: (v) => {
    untile = v;
  } });
  Object.defineProperty(globalThis, "cams", { configurable: true, get: () => cams, set: (v) => {
    cams = v;
  } });
  Object.defineProperty(globalThis, "bigT", { configurable: true, get: () => bigT, set: (v) => {
    bigT = v;
  } });
  Object.defineProperty(globalThis, "camAsk", { configurable: true, get: () => camAsk, set: (v) => {
    camAsk = v;
  } });
  Object.defineProperty(globalThis, "camera", { configurable: true, get: () => camera, set: (v) => {
    camera = v;
  } });

  // src/app/17-nav.ts
  function noteLoop(on) {
    if (!R) return;
    if (on && !R.nt) {
      R.nt = setInterval(spawnNote, document.documentElement.classList.contains("cl") ? 900 : 380);
      spawnNote();
    } else if (!on && R.nt) {
      clearInterval(R.nt);
      R.nt = 0;
    }
  }
  function spawnNote() {
    const r = $("#room"), b = $("#bm");
    if (!r || !b || b.classList.contains("hide") || document.hidden || r.querySelectorAll(".nt").length >= 6) return;
    const n = document.createElement("i"), dur = 1500 + (Math.random() * 600 | 0), dx = Math.random() * 64 - 32 | 0;
    n.className = "nt";
    n.textContent = ["♪", "♫", "♬"][Math.random() * 3 | 0];
    n.style.cssText = `--dx:${dx}px;--r:${dx * 0.6 | 0}deg;--s:${16 + (Math.random() * 10 | 0)}px;animation-duration:${dur}ms`;
    r.append(n);
    setTimeout(() => n.remove(), dur + 80);
  }
  function initTilt() {
    return;
    const nav2 = document.getElementById("nav");
    if (!nav2 || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0, sx = 0, sy = 0, jx = 0, jy = 0, got = 0, gx = 0, gy = 0, init = 0, asked = 0;
    const cl = (v, a) => Math.max(-a, Math.min(a, v));
    const on = () => document.documentElement.dataset.th == "white" && !R && !document.hidden;
    const paint = () => {
      raf = 0;
      cx += (tx + sx - cx) * 0.3;
      cy += (ty + sy - cy) * 0.3;
      sx *= 0.86;
      sy *= 0.86;
      jx *= 0.86;
      jy *= 0.86;
      nav2.style.setProperty("--rx", cx.toFixed(1) + "deg");
      nav2.style.setProperty("--ry", cy.toFixed(1) + "deg");
      nav2.style.setProperty("--jx", jx.toFixed(1) + "px");
      nav2.style.setProperty("--jy", jy.toFixed(1) + "px");
      if (Math.abs(tx + sx - cx) > 0.15 || Math.abs(ty + sy - cy) > 0.15 || Math.abs(sx) > 0.1 || Math.abs(sy) > 0.1 || Math.abs(jx) > 0.1 || Math.abs(jy) > 0.1) raf = requestAnimationFrame(paint);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const orient = (beta, gamma) => {
      got = 1;
      tx = cl((50 - beta) * 0.45, 16);
      ty = cl(gamma * 0.6, 22);
      kick();
    };
    const motion = (x, y, z) => {
      got = got || 1;
      if (!init) {
        gx = x;
        gy = y;
        init = 1;
        return;
      }
      gx += (x - gx) * 0.06;
      gy += (y - gy) * 0.06;
      const dx = x - gx, dy = y - gy;
      if (Math.abs(dx) + Math.abs(dy) < 0.04) return;
      sy = cl(sy + dx * 2.2, 14);
      sx = cl(sx - dy * 2.2, 12);
      jx = cl(jx - dx * 3, 8);
      jy = cl(jy + dy * 3, 8);
      kick();
    };
    window.addEventListener("deviceorientation", (e) => {
      if (!on() || e.beta == null) return;
      orient(e.beta, e.gamma);
    }, { passive: true });
    window.addEventListener("devicemotion", (e) => {
      if (!on()) return;
      const a = e.accelerationIncludingGravity;
      if (a && a.x != null) motion(a.x, a.y, a.z);
    }, { passive: true });
    const ask = () => {
      if (asked) return;
      asked = 1;
      [window.DeviceOrientationEvent, window.DeviceMotionEvent].forEach((C) => {
        try {
          if (C && typeof C.requestPermission == "function") C.requestPermission().catch(() => {
          });
        } catch (e) {
        }
      });
    };
    document.addEventListener("click", ask, { passive: true });
    setTimeout(() => {
      if (got) return;
      const tg = window.Telegram && Telegram.WebApp;
      if (!tg || !tg.isVersionAtLeast || !tg.isVersionAtLeast("8.0")) return;
      try {
        if (tg.DeviceOrientation) {
          tg.onEvent("deviceOrientationChanged", () => {
            if (!on()) return;
            const d = tg.DeviceOrientation;
            if (d.beta != null) orient(d.beta * 57.3, d.gamma * 57.3);
          });
          tg.DeviceOrientation.start({ refresh_rate: 60 });
        }
      } catch (e) {
      }
      try {
        if (tg.Accelerometer) {
          tg.onEvent("accelerometerChanged", () => {
            if (!on()) return;
            const a = tg.Accelerometer;
            if (a.x != null) motion(a.x, a.y, a.z);
          });
          tg.Accelerometer.start({ refresh_rate: 60 });
        }
      } catch (e) {
      }
    }, 2500);
    const touch = (e) => {
      if (!on()) return;
      const t = e.touches[0], r = nav2.getBoundingClientRect();
      tx = cl(-((t.clientY - r.top) / r.height - 0.5) * 30, 16);
      ty = cl(((t.clientX - r.left) / r.width - 0.5) * 40, 20);
      kick();
    };
    nav2.addEventListener("touchstart", touch, { passive: true });
    nav2.addEventListener("touchmove", touch, { passive: true });
    nav2.addEventListener("touchend", () => {
      if (!got) {
        tx = 0;
        ty = 0;
        kick();
      }
    }, { passive: true });
  }
  function __init4() {
  }
  Object.defineProperty(globalThis, "noteLoop", { configurable: true, get: () => noteLoop, set: (v) => {
    noteLoop = v;
  } });
  Object.defineProperty(globalThis, "spawnNote", { configurable: true, get: () => spawnNote, set: (v) => {
    spawnNote = v;
  } });
  Object.defineProperty(globalThis, "initTilt", { configurable: true, get: () => initTilt, set: (v) => {
    initTilt = v;
  } });

  // src/app/18-gamenet.ts
  var PK_FEED;
  var PK_SNAP;
  var PK_CK;
  var PK_ALLOW;
  var PK_SANDBOX;
  var PK_MAP;
  var PK_GL;
  var PK_ORDER;
  var PK;
  var pkLabel;
  var pkTouch;
  var PKT;
  var PKIO;
  var pkCard;
  function pkNorm(g) {
    if (!g || typeof g != "object") return null;
    const slug = String(g.slug || ""), embed = String(g.embedUrl || "");
    if (!/^[a-z0-9][a-z0-9-]{0,90}$/.test(slug) || !/^https:\/\/playkovo\.com\/embed\/[A-Za-z0-9._~-]+$/.test(embed)) return null;
    const img = (u) => typeof u == "string" && /^https:\/\/assets\.playkovo\.com\/[^\s"'<>\\]+$/.test(u) ? u : "";
    const list = (a) => (Array.isArray(a) ? a : []).map(String).filter((x) => /^[a-z0-9][a-z0-9-]{0,30}$/.test(x)).slice(0, 8);
    const gu = typeof g.gameUrl == "string" && /^https:\/\/playkovo\.com\/games\/[A-Za-z0-9._~-]+$/.test(g.gameUrl) ? g.gameUrl : "";
    const dev = ["all", "desktop", "mobile"].includes(g.deviceSupport) ? g.deviceSupport : "all", or = ["landscape", "portrait", "any"].includes(g.screenOrientation) ? g.screenOrientation : "any";
    return { slug, embed, gameUrl: gu, title: String(g.title || g.gameName || slug).slice(0, 80), desc: String(g.shortDescription || "").slice(0, 240), ins: String(g.instructions || "").slice(0, 700), ctl: String(g.controls || "").slice(0, 700), thumb: img(g.thumbnailUrl || g.thumbnail || g.iconUrl), cats: list(g.categories), tags: list(g.tags), device: dev, orient: or, orig: !!g.playkovoOriginal, created: String(g.createdAt || "").slice(0, 32) };
  }
  function pkPrep(g) {
    const gs = [...new Set(g.cats.map((c) => PK_MAP[c] || "x-" + c))];
    if (!gs.length) gs.push("x-other");
    g.groups = gs;
    g.hay = (g.title + " " + g.desc + " " + g.cats.join(" ") + " " + g.tags.join(" ") + " " + gs.map(pkLabel).join(" ")).toLowerCase();
    return g;
  }
  function pkSet(list, src, updated) {
    const seen = /* @__PURE__ */ new Set(), out = [];
    for (const r of list) {
      const g = pkNorm(r);
      if (g && !seen.has(g.slug)) {
        seen.add(g.slug);
        out.push(pkPrep(g));
      }
    }
    if (!out.length) throw new Error("empty catalog");
    PK.games = out;
    PK.by = new Map(out.map((g) => [g.slug, g]));
    PK.src = src;
    PK.updated = String(updated || "").slice(0, 32);
    PK.t = Date.now();
  }
  function pkCache() {
    try {
      const c = JSON.parse(localStorage.getItem(PK_CK) || "null");
      if (c && Array.isArray(c.games) && Date.now() - c.at < 7 * 864e5) return c;
    } catch (e) {
    }
    return null;
  }
  function pkSave() {
    try {
      localStorage.setItem(PK_CK, JSON.stringify({ at: Date.now(), updated: PK.updated, games: PK.games.map((g) => ({ slug: g.slug, embedUrl: g.embed, gameUrl: g.gameUrl, title: g.title, shortDescription: g.desc, instructions: g.ins, controls: g.ctl, thumbnailUrl: g.thumb, categories: g.cats, tags: g.tags, deviceSupport: g.device, screenOrientation: g.orient, playkovoOriginal: g.orig, createdAt: g.created })) }));
    } catch (e) {
    }
  }
  async function pkJson(url, ms) {
    const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms);
    try {
      const r = await fetch(url, { signal: ac.signal, cache: "no-store", credentials: "omit" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.json();
    } finally {
      clearTimeout(t);
    }
  }
  async function pkLoad(force) {
    if (PK.loading) return;
    PK.loading = 1;
    PK.err = "";
    PK.errLive = "";
    PK.errSnap = "";
    if (!PK.games.length) {
      const c = pkCache();
      if (c) {
        try {
          pkSet(c.games, "cache", c.updated);
        } catch (e) {
        }
      }
    }
    pkDraw();
    let ok = false;
    try {
      const d = await pkJson(PK_FEED, 1e4);
      pkSet(d.games, "live", d.updatedAt);
      ok = true;
    } catch (e) {
      PK.errLive = String(e && e.message || e).slice(0, 120);
    }
    if (!ok) {
      try {
        const d = await pkJson(PK_SNAP + "?h=" + Math.floor(Date.now() / 36e5), 1e4);
        pkSet(d.games, "snapshot", d.updatedAt);
        ok = true;
      } catch (e) {
        PK.errSnap = String(e && e.message || e).slice(0, 120);
      }
    }
    PK.loading = 0;
    if (ok) pkSave();
    else if (!PK.games.length) PK.err = "x";
    pkDraw();
  }
  function pkSection() {
    return `<section class="pk"><div class="pk-h"><h2>کاتالوگ بازی‌ها</h2></div><div class="pk-s"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg><input id="pkq" type="search" autocomplete="off" placeholder="جستجوی بازی..." value="${esc(PK.q)}"></div><div class="pk-chips" id="pkc"></div><div class="pk-st" id="pkst"></div><div class="pk-grid" id="pkg"></div><div id="pkmore"></div></section>`;
  }
  function pkInit() {
    const q = $("#pkq"), c = $("#pkc"), g = $("#pkg");
    if (!g) return;
    q.oninput = () => {
      clearTimeout(PKT);
      PKT = setTimeout(() => {
        PK.q = q.value;
        PK.shown = 24;
        pkDraw();
      }, 180);
    };
    c.onclick = (e) => {
      const b = e.target.closest("[data-c]");
      if (!b) return;
      PK.cat = b.dataset.c;
      PK.shown = 24;
      pkDraw();
    };
    g.onclick = (e) => {
      const b = e.target.closest("[data-s]");
      if (b) pkPlay(b.dataset.s);
    };
    if (!PK.games.length) {
      const k = pkCache();
      if (k) {
        try {
          pkSet(k.games, "cache", k.updated);
        } catch (e) {
        }
      }
    }
    pkDraw();
    if (!PK.games.length || Date.now() - PK.t > 6e5) pkLoad();
  }
  function pkList() {
    const q = PK.q.trim().toLowerCase();
    return PK.games.filter((g) => (PK.cat == "all" || g.groups.includes(PK.cat)) && (!q || g.hay.includes(q)));
  }
  function pkDraw() {
    const c = $("#pkc"), g = $("#pkg"), st = $("#pkst"), mo = $("#pkmore");
    if (!g) return;
    const cnt = /* @__PURE__ */ new Map();
    PK.games.forEach((x) => x.groups.forEach((k) => cnt.set(k, (cnt.get(k) || 0) + 1)));
    const keys = [...cnt.keys()].sort((a, b2) => {
      const ia = PK_ORDER.indexOf(a), ib = PK_ORDER.indexOf(b2);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || cnt.get(b2) - cnt.get(a);
    });
    if (PK.cat != "all" && !cnt.has(PK.cat)) PK.cat = "all";
    c.innerHTML = PK.games.length ? [["all", "همه", PK.games.length], ...keys.map((k) => [k, pkLabel(k), cnt.get(k)])].map(([k, l, n]) => `<button class="pk-chip${PK.cat == k ? " on" : ""}" data-c="${esc(k)}">${esc(l)}<small>${n}</small></button>`).join("") : "";
    const sk = '<div class="pks"></div>'.repeat(6);
    if (!PK.games.length) {
      st.innerHTML = "";
      mo.innerHTML = "";
      g.innerHTML = PK.loading ? sk : PK.err ? `<div class="pk-err"><b>اتصال به کاتالوگ بازی‌ها برقرار نشد</b>اینترنت را بررسی کنید و دوباره تلاش کنید.<code>${esc([PK.errLive && "live: " + PK.errLive, PK.errSnap && "snapshot: " + PK.errSnap].filter(Boolean).join(" | "))}</code><button class="btn" onclick="pkLoad(1)">تلاش دوباره</button></div>` : sk;
      return;
    }
    const all = pkList(), vis = all.slice(0, PK.shown);
    st.innerHTML = `<span>${all.length} بازی</span><span style="display:flex;align-items:center;gap:8px">${PK.loading ? '<i class="spn"></i>' : ""}<button onclick="pkLoad(1)" aria-label="بارگذاری دوباره">↻</button></span>`;
    g.innerHTML = vis.length ? vis.map(pkCard).join("") : '<div class="pk-none">بازی‌ای پیدا نشد</div>';
    mo.innerHTML = all.length > vis.length ? '<button class="pk-more" onclick="pkMore()">نمایش بیشتر</button>' : "";
    if (PKIO) {
      PKIO.disconnect();
      PKIO = null;
    }
    const b = mo.firstElementChild;
    if (b && "IntersectionObserver" in window) {
      PKIO = new IntersectionObserver((es) => {
        if (es.some((e) => e.isIntersecting)) pkMore();
      }, { rootMargin: "300px" });
      PKIO.observe(b);
    }
  }
  function pkMore() {
    PK.shown += 24;
    pkDraw();
  }
  function pkBack() {
    pkClose();
  }
  function pkTgBack(on) {
    try {
      const tg = window.Telegram && Telegram.WebApp;
      if (!tg || !tg.BackButton) return;
      if (on) {
        tg.BackButton.onClick(pkBack);
        tg.BackButton.show();
      } else {
        tg.BackButton.offClick(pkBack);
        tg.BackButton.hide();
      }
    } catch (e) {
    }
  }
  function pkPlay(slug) {
    const g = PK.by.get(slug);
    if (!g) return;
    if (g.device == "desktop" && pkTouch()) return toast("این بازی فقط برای کامپیوتر است");
    pkClose();
    const d = document.createElement("div");
    d.id = "pkp";
    d.className = "pkp";
    d.innerHTML = `<div class="pkp-bar"><button class="pkp-x" aria-label="بستن">×</button><b class="pkp-t">${esc(g.title)}</b><div class="pkp-a"><button class="pkp-i" aria-label="توضیحات">i</button><button class="pkp-r" aria-label="بارگذاری دوباره">↻</button>${g.orient == "landscape" && pkTouch() ? '<button class="pkp-o" aria-label="افقی">⤾</button>' : ""}<button class="pkp-fb" aria-label="تمام صفحه">⛶</button></div></div><div class="pkp-box"><div class="pkp-ld"><i class="spn"></i><span>در حال بارگذاری بازی…</span><div class="pkp-slow">اگر بازی باز نشد، بارگذاری دوباره را بزنید یا آن را در PlayKovo باز کنید.${g.gameUrl ? `<br><a class="pkp-lnk" href="${esc(g.gameUrl)}" target="_blank" rel="noopener">ادامه در سایت PlayKovo</a>` : ""}</div></div></div><div class="pkp-info" hidden><h4>Description</h4><p dir="auto">${esc(g.desc)}</p>${g.ins ? `<h4>How to play</h4><p dir="auto">${esc(g.ins)}</p>` : ""}${g.ctl ? `<h4>Controls</h4><p dir="auto">${esc(g.ctl)}</p>` : ""}${g.gameUrl ? `<a href="${esc(g.gameUrl)}" target="_blank" rel="noopener">ادامه در سایت PlayKovo</a>` : ""}</div>`;
    document.body.append(d);
    PK.open = slug;
    d.querySelector(".pkp-x").onclick = () => pkClose();
    d.querySelector(".pkp-i").onclick = () => {
      const i = d.querySelector(".pkp-info");
      i.hidden = !i.hidden;
    };
    d.querySelector(".pkp-r").onclick = () => pkMount(g);
    const o = d.querySelector(".pkp-o");
    if (o) o.onclick = pkRot;
    d.querySelector(".pkp-fb").onclick = pkFs;
    pkMount(g);
    pkTgBack(true);
  }
  function pkMount(g) {
    const d = $("#pkp");
    if (!d) return;
    const box = d.querySelector(".pkp-box");
    box.querySelectorAll("iframe").forEach((f2) => {
      f2.src = "about:blank";
      f2.remove();
    });
    d.classList.remove("ready", "slow");
    clearTimeout(PK.slowT);
    const f = document.createElement("iframe");
    f.title = g.title;
    f.setAttribute("allow", PK_ALLOW);
    f.setAttribute("sandbox", PK_SANDBOX);
    f.allowFullscreen = true;
    f.onload = () => {
      if (f.src && f.src != "about:blank") d.classList.add("ready");
    };
    box.append(f);
    f.src = g.embed;
    PK.slowT = setTimeout(() => {
      if (!d.classList.contains("ready")) d.classList.add("slow");
    }, 12e3);
  }
  function pkFs() {
    const d = $("#pkp");
    if (!d) return;
    if (document.fullscreenElement) {
      document.exitFullscreen && document.exitFullscreen();
      return;
    }
    try {
      const q = (d.requestFullscreen || d.webkitRequestFullscreen).call(d);
      if (q && q.catch) q.catch(() => {
        try {
          Telegram.WebApp.requestFullscreen();
        } catch (e) {
        }
      });
    } catch (e) {
      try {
        Telegram.WebApp.requestFullscreen();
      } catch (x) {
      }
    }
  }
  function pkRot() {
    const d = $("#pkp");
    if (!d) return;
    if (d.classList.contains("rot")) {
      d.classList.remove("rot");
      return;
    }
    try {
      if (document.fullscreenElement && screen.orientation && screen.orientation.lock) {
        screen.orientation.lock("landscape").catch(() => d.classList.add("rot"));
        return;
      }
    } catch (e) {
    }
    d.classList.add("rot");
  }
  function pkClose() {
    const d = $("#pkp");
    if (d) {
      clearTimeout(PK.slowT);
      d.querySelectorAll("iframe").forEach((f) => {
        f.src = "about:blank";
        f.remove();
      });
      d.remove();
      pkTgBack(false);
    }
    PK.open = "";
    try {
      if (document.fullscreenElement) document.exitFullscreen();
    } catch (e) {
    }
    try {
      screen.orientation && screen.orientation.unlock && screen.orientation.unlock();
    } catch (e) {
    }
  }
  function __init5() {
    ;
    PK_FEED = "https://playkovo.com/api/embed-games?format=json";
    ;
    PK_SNAP = "./playkovo-games.json";
    ;
    PK_CK = "pk_cache_v1";
    ;
    PK_ALLOW = "fullscreen; autoplay; gamepad; pointer-lock";
    ;
    PK_SANDBOX = "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-pointer-lock allow-modals allow-orientation-lock allow-presentation";
    ;
    PK_MAP = { arcade: "arcade", hypercasual: "arcade", skill: "arcade", puzzle: "puzzle", "block-puzzle": "puzzle", logic: "puzzle", brain: "puzzle", io: "comp", racing: "comp", driving: "comp", multiplayer: "comp", shooting: "action", action: "action", fighting: "action", strategy: "strategy", simulation: "strategy", adventure: "adv", sports: "sport", sport: "sport", football: "sport", soccer: "sport", basketball: "sport", casual: "fun", "idle-clicker": "fun", clicker: "fun", tycoon: "fun" };
    ;
    PK_GL = { arcade: "آرکید", puzzle: "فکری", comp: "مسابقه‌ای", action: "اکشن", strategy: "استراتژی", adv: "ماجراجویی", sport: "ورزشی", fun: "سرگرمی" };
    ;
    PK_ORDER = ["arcade", "puzzle", "comp", "action", "strategy", "adv", "sport", "fun"];
    ;
    PK = { games: [], by: /* @__PURE__ */ new Map(), q: "", cat: "all", shown: 24, loading: 0, err: "", errLive: "", errSnap: "", src: "", updated: "", t: 0, open: "" };
    ;
    pkLabel = (k) => PK_GL[k] || (k == "x-other" ? "سایر" : k.replace(/^x-/, "").replace(/-/g, " "));
    ;
    pkTouch = () => {
      try {
        return matchMedia("(pointer:coarse)").matches || /android|iphone|ipad|ipod/i.test(navigator.userAgent);
      } catch (e) {
        return false;
      }
    };
    ;
    PKT = 0;
    ;
    PKIO = null;
    ;
    pkCard = (g) => `<button class="pkc" data-s="${esc(g.slug)}"><span class="im">${g.thumb ? `<img src="${esc(g.thumb)}" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : ""}<span class="bd">${g.orig ? "<span>اورجینال</span>" : ""}${g.device == "desktop" ? "<span>دسکتاپ</span>" : ""}${g.orient == "portrait" ? "<span>عمودی</span>" : g.orient == "landscape" ? "<span>افقی</span>" : ""}</span><span class="pl"></span></span><span class="pt"><b>${esc(g.title)}</b><em>${g.groups.slice(0, 2).map((k) => `<span>${esc(pkLabel(k))}</span>`).join(" · ")}</em></span></button>`;
    document.addEventListener("keydown", (e) => {
      if (e.key == "Escape" && PK.open) pkClose();
    });
  }
  Object.defineProperty(globalThis, "PK_FEED", { configurable: true, get: () => PK_FEED });
  Object.defineProperty(globalThis, "PK_SNAP", { configurable: true, get: () => PK_SNAP });
  Object.defineProperty(globalThis, "PK_CK", { configurable: true, get: () => PK_CK });
  Object.defineProperty(globalThis, "PK_ALLOW", { configurable: true, get: () => PK_ALLOW });
  Object.defineProperty(globalThis, "PK_SANDBOX", { configurable: true, get: () => PK_SANDBOX });
  Object.defineProperty(globalThis, "PK_MAP", { configurable: true, get: () => PK_MAP });
  Object.defineProperty(globalThis, "PK_GL", { configurable: true, get: () => PK_GL });
  Object.defineProperty(globalThis, "PK_ORDER", { configurable: true, get: () => PK_ORDER });
  Object.defineProperty(globalThis, "PK", { configurable: true, get: () => PK });
  Object.defineProperty(globalThis, "pkLabel", { configurable: true, get: () => pkLabel });
  Object.defineProperty(globalThis, "pkTouch", { configurable: true, get: () => pkTouch });
  Object.defineProperty(globalThis, "pkNorm", { configurable: true, get: () => pkNorm, set: (v) => {
    pkNorm = v;
  } });
  Object.defineProperty(globalThis, "pkPrep", { configurable: true, get: () => pkPrep, set: (v) => {
    pkPrep = v;
  } });
  Object.defineProperty(globalThis, "pkSet", { configurable: true, get: () => pkSet, set: (v) => {
    pkSet = v;
  } });
  Object.defineProperty(globalThis, "pkCache", { configurable: true, get: () => pkCache, set: (v) => {
    pkCache = v;
  } });
  Object.defineProperty(globalThis, "pkSave", { configurable: true, get: () => pkSave, set: (v) => {
    pkSave = v;
  } });
  Object.defineProperty(globalThis, "pkJson", { configurable: true, get: () => pkJson, set: (v) => {
    pkJson = v;
  } });
  Object.defineProperty(globalThis, "pkLoad", { configurable: true, get: () => pkLoad, set: (v) => {
    pkLoad = v;
  } });
  Object.defineProperty(globalThis, "pkSection", { configurable: true, get: () => pkSection, set: (v) => {
    pkSection = v;
  } });
  Object.defineProperty(globalThis, "PKT", { configurable: true, get: () => PKT, set: (v) => {
    PKT = v;
  } });
  Object.defineProperty(globalThis, "PKIO", { configurable: true, get: () => PKIO, set: (v) => {
    PKIO = v;
  } });
  Object.defineProperty(globalThis, "pkInit", { configurable: true, get: () => pkInit, set: (v) => {
    pkInit = v;
  } });
  Object.defineProperty(globalThis, "pkList", { configurable: true, get: () => pkList, set: (v) => {
    pkList = v;
  } });
  Object.defineProperty(globalThis, "pkCard", { configurable: true, get: () => pkCard });
  Object.defineProperty(globalThis, "pkDraw", { configurable: true, get: () => pkDraw, set: (v) => {
    pkDraw = v;
  } });
  Object.defineProperty(globalThis, "pkMore", { configurable: true, get: () => pkMore, set: (v) => {
    pkMore = v;
  } });
  Object.defineProperty(globalThis, "pkBack", { configurable: true, get: () => pkBack, set: (v) => {
    pkBack = v;
  } });
  Object.defineProperty(globalThis, "pkTgBack", { configurable: true, get: () => pkTgBack, set: (v) => {
    pkTgBack = v;
  } });
  Object.defineProperty(globalThis, "pkPlay", { configurable: true, get: () => pkPlay, set: (v) => {
    pkPlay = v;
  } });
  Object.defineProperty(globalThis, "pkMount", { configurable: true, get: () => pkMount, set: (v) => {
    pkMount = v;
  } });
  Object.defineProperty(globalThis, "pkFs", { configurable: true, get: () => pkFs, set: (v) => {
    pkFs = v;
  } });
  Object.defineProperty(globalThis, "pkRot", { configurable: true, get: () => pkRot, set: (v) => {
    pkRot = v;
  } });
  Object.defineProperty(globalThis, "pkClose", { configurable: true, get: () => pkClose, set: (v) => {
    pkClose = v;
  } });

  // src/app/04-pages.ts
  var gearPath;
  var I3;
  var I4;
  var NC;
  var NC2;
  var NETT;
  var TAPK;
  var MAFIA_ORIGIN;
  function netRow() {
    return `<div class="li"><span>وضعیت اینترنت ROYAL</span><span style="display:flex;align-items:center;gap:8px"><span class="sub" id="nett">در حال بررسی…</span><i class="nd n" id="netd" style="width:8px;height:8px"></i></span></div>`;
  }
  function netLine() {
    const m = R && R.M.get(S.id);
    return `<div class="li"><span>وضعیت اینترنت شما</span><span style="display:flex;align-items:center;gap:8px"><span class="sub">${{ g: "متصل", y: "ناپایدار", r: "قطع اتصال", n: "در حال بررسی…" }[m ? qc(m) : "n"]}</span><i class="nd ${m ? qc(m) : "n"}" style="width:8px;height:8px"></i></span></div>`;
  }
  async function netProbe() {
    if (!$("#netd")) return;
    let c, txt;
    const ping = async (u, ms) => {
      const ac = new AbortController(), to = setTimeout(() => ac.abort(), ms), t0 = performance.now();
      try {
        await fetch(u + (u.includes("?") ? "&" : "?") + "_=" + Date.now(), { cache: "no-store", mode: "no-cors", signal: ac.signal });
        return performance.now() - t0;
      } catch (e) {
        return -1;
      } finally {
        clearTimeout(to);
      }
    };
    if (!navigator.onLine) {
      c = "r";
      txt = "قطع اتصال";
    } else {
      const lk = CONFIG.LIVEKIT_URL ? CONFIG.LIVEKIT_URL.replace(/^wss:/, "https:").replace(/^ws:/, "http:") : "";
      const [a, b] = await Promise.all([ping(CONFIG.SB_URL + "/auth/v1/health", 6e3), lk ? ping(lk, 6e3) : Promise.resolve(0)]);
      if (a < 0) {
        c = "r";
        txt = "قطع اتصال";
      } else if (b < 0 || a > 1500 || b > 1500) {
        c = "y";
        txt = "ناپایدار";
      } else {
        c = "g";
        txt = "متصل";
      }
    }
    const d = $("#netd");
    if (d) {
      d.className = "nd " + c;
      const t = $("#nett");
      if (t) t.textContent = txt;
    }
    clearTimeout(NETT);
    if ($("#netd")) NETT = setTimeout(netProbe, 8e3);
  }
  function nav() {
    $("#nav").innerHTML = [["pub", "اتاق عمومی"], ["prv", "اتاق خصوصی"], ["game", "گیم‌نت"], ["set", "تنظیمات"]].map(([k, l]) => `<button data-k="${k}" class="${S.tab == k ? "on" : ""}${TAPK == k ? " tap" : ""}" style="--tc:${NC[k]}" onclick="go('${k}')"><span class="ni">${I4[k]}<i class="sw"></i></span><span class="nl">${l}</span></button>`).join("");
    $("#fab").style.display = S.tab == "pub" ? "flex" : "none";
  }
  function go(t) {
    TAPK = t;
    S.tab = t;
    save();
    render();
    setTimeout(() => {
      TAPK = "";
    }, 700);
  }
  function render() {
    $("#hd").textContent = appName();
    nav();
    ({ pub: pubView, prv: prvView, set: setView, game: gameView })[S.tab]();
  }
  function gameView() {
    $("#main").innerHTML = `<h2 class="gw">خوش آمدی، ${esc(S.name)}</h2><section class="gn-card"><div class="gn-copy"><h2>مافیا رویال</h2><p>بازی گروهی پر از نقش‌های مخفی، شب و روز، رأی‌گیری، صدا و چت.</p><div class="gn-tags"><span>۲۱ نقش</span><span>صدا و چت</span><span>بدون ثبت‌نام مجدد</span></div><button class="gn-start" onclick="launchMafia()">شروع بازی</button></div><div class="gn-cover" role="img" aria-label="تصویر مافیا رویال"></div></section>${pkSection()}`;
    pkInit();
  }
  function launchMafia() {
    if (!sharedIdentityReady) {
      toast("ورود مشترک هنوز آماده نیست؛ تنظیمات احراز هویت سرور باید فعال شود.");
      return;
    }
    const frame = document.getElementById("gnFrame");
    if (!frame) return toast("بخش بازی آماده اتصال نهایی سرور است");
    frame.classList.add("open");
    const f = document.getElementById("gnGameFrame");
    if (!f.dataset.loaded) {
      f.src = "https://royale-4yeh.onrender.com/";
      f.dataset.loaded = "1";
    }
  }
  function closeMafia() {
    document.getElementById("gnFrame")?.classList.remove("open");
  }
  async function pubView() {
    prune();
    const draw = () => {
      const L = (a, e) => a.length ? a.map((r) => `<div class="card"><div class="grow"><b>${esc(r.name || r.id)}</b><div class="sub">${esc(r.date || "")}</div></div><button class="btn" onclick="enterRoom({id:'${esc(r.id)}',role:'member'})">ورود</button></div>`).join("") : `<div class="empty">${e}</div>`;
      prune();
      $("#main").innerHTML = `<h2>اتاق‌هایی که دعوت شده‌اید</h2>${L(S.rooms.invited, "دعوتی ندارید.")}<h2 style="margin-top:20px">تاریخچه اتاق‌ها</h2>${L(S.rooms.history, "هنوز در اتاقی نبوده‌اید.")}`;
    };
    draw();
    try {
      const r = await sb(`vc_invites?to_id=eq.${S.id}&created=gte.${encodeURIComponent(new Date(Date.now() - 6e5).toISOString())}&order=created.desc&limit=20`);
      S.rooms.invited = r.map((x) => ({ id: x.room, name: "دعوت از " + x.from_name, date: new Date(x.created).toLocaleString(LOC()), ts: Date.parse(x.created) })).filter((x, i, a) => a.findIndex((y) => y.id == x.id) == i);
      save();
      if (S.tab == "pub") draw();
    } catch (e) {
      if (!window.IE) {
        window.IE = 1;
        toast("دریافت دعوت‌ها ناموفق: " + e.message);
      }
    }
  }
  async function loadPrv() {
    try {
      const r = await sb(`vc_requests?or=(from_id.eq.${S.id},to_id.eq.${S.id})&status=neq.rejected&order=created.desc`);
      const ids = [...new Set(r.flatMap((x) => [x.from_id, x.to_id]).filter((i) => i != S.id))];
      const pf = ids.length ? await sb(`vc_profiles?id=in.(${ids.join(",")})`) : [];
      const nm = Object.fromEntries(pf.map((p) => [p.id, p]));
      const w = (id) => ({ id, name: (nm[id] || {}).name || id, photo: (nm[id] || {}).photo || "" });
      S.inv = r.filter((x) => x.to_id == S.id && x.status == "pending").map((x) => w(x.from_id));
      S.out = r.filter((x) => x.from_id == S.id && x.status == "pending").map((x) => w(x.to_id));
      S.contacts = r.filter((x) => x.status == "accepted").map((x) => w(x.from_id == S.id ? x.to_id : x.from_id));
    } catch (e) {
      toast(e.message);
    }
  }
  function prvView() {
    const draw = () => {
      const list = S.sub == "in" ? S.inv : S.out;
      $("#main").innerHTML = `<div class="sub" style="margin-bottom:8px">آیدی شما: <b style="color:var(--t)">${shortId(S.id)}</b> <button class="btn g" style="padding:3px 10px;font-size:12px" onclick="navigator.clipboard&&navigator.clipboard.writeText('${shortId(S.id)}');toast('کپی شد')">کپی</button></div>
  <div style="display:flex;gap:8px"><input id="tid" placeholder="آیدی کاربر"><button class="btn" onclick="sendReq()" style="flex:none">درخواست</button></div>
  <div class="seg"><button class="${S.sub == "in" ? "on" : ""}" onclick="S.sub='in';draw2()">درخواست‌های دریافتی</button><button class="${S.sub == "out" ? "on" : ""}" onclick="S.sub='out';draw2()">درخواست‌های داده‌شده</button></div>
  ${list.length ? list.map((r) => `<div class="card">${avh(r.name, r.photo)}<div class="grow"><b>${esc(r.name || r.id)}</b><div class="sub">${esc(r.id)}</div></div>${S.sub == "in" ? `<button class="btn" onclick="ansReq('${esc(r.id)}',1)">قبول</button><button class="btn g" onclick="ansReq('${esc(r.id)}',0)">رد</button>` : `<span class="sub">در انتظار</span>`}</div>`).join("") : `<div class="empty">${S.sub == "in" ? "درخواست دریافتی ندارید." : "درخواستی نفرستاده‌اید."}</div>`}
  <h2 style="margin-top:18px">مخاطبین</h2>${S.contacts.length ? S.contacts.map((c) => `<div class="card"><span class="${ONL.has(c.id) ? "onl" : ""}">${avh(c.name, c.photo)}</span><div class="grow"><b>${esc(c.name)}</b></div><button class="btn" onclick="callContact('${esc(c.id)}')">تماس</button></div>`).join("") : `<div class="empty">هنوز مخاطبی ندارید.</div>`}`;
    };
    window.draw2 = draw;
    draw();
    loadPrv().then(() => {
      if (S.tab == "prv") draw();
    });
  }
  async function sendReq() {
    const id = $("#tid").value.trim();
    if (!id) return toast("آیدی را وارد کنید");
    if (id == S.id || id.toLowerCase() == shortId(S.id)) return toast("این آیدی خودتان است");
    try {
      const u = await findUser(id, sb);
      if (!u.length) return toast("کاربری با این آیدی پیدا نشد");
      await sb("vc_requests", jb({ from_id: S.id, to_id: u[0].id }));
      log("درخواست مخاطب برای " + id);
      toast("درخواست ارسال شد");
      $("#tid").value = "";
      prvView();
    } catch (e) {
      toast(e.code == 409 ? "قبلاً درخواست داده‌اید" : e.message);
    }
  }
  async function ansReq(id, ok) {
    try {
      await sb(`vc_requests?from_id=eq.${id}&to_id=eq.${S.id}`, { method: "PATCH", body: JSON.stringify({ status: ok ? "accepted" : "rejected" }) });
      log((ok ? "قبول" : "رد") + " درخواست " + id);
      prvView();
    } catch (e) {
      toast(e.message);
    }
  }
  function setView() {
    $("#main").innerHTML = `<div class="rybrand">ROYAL</div><div class="pf"><div class="pw">${avh(S.name, S.photo)}<button class="pen" onclick="editMenu()">${I.pen}</button></div><b style="font-size:18px">${esc(S.name)}</b></div>
 <div class="list">${netRow()}${langRow()}<div class="li" onclick="supp()">ارتباط با پشتیبانی<span class="sub">›</span></div><div class="li" onclick="actv()">فعالیت<span class="sub">›</span></div></div><div id="thw">${thHtml()}</div><div id="ryBox"></div><div id="ownr"></div>
 <input type="file" id="pf" accept="image/*" hidden onchange="setPhoto(this.files[0])">`;
    loadThemes();
    loadOwner();
    netProbe();
    RY2.drawSettings();
    globalThis.RoyalInfra?.mount($("#main"));
  }
  function editMenu() {
    dlg('<p class="tgx">ویرایش پروفایل</p>', [["تغییر نام", "", () => {
      setTimeout(nameDlg, 0);
    }], ["تغییر عکس پروفایل", "", () => {
      $("#pf").click();
    }], ["انتخاب آواتار", "", () => {
      setTimeout(avatarDlg, 0);
    }], ["لغو", "g"]]);
  }
  const ROYAL_AVATARS = Array.from({ length: 16 }, (_, i) => `./av-${String(i + 1).padStart(2, "0")}.webp`);
  function avatarDlg() {
    const selected = ROYAL_AVATARS.includes(S.photo) ? S.photo : "";
    const options = ROYAL_AVATARS.map((src, i) => `<button type="button" class="royal-avatar-option${src === selected ? " selected" : ""}" data-avatar="${src}" aria-label="آواتار ${i + 1}" aria-pressed="${src === selected}"><img src="${src}" alt="آواتار ${i + 1}" loading="lazy" decoding="async"><span>${String(i + 1).padStart(2, "0")}</span></button>`).join("");
    const m = dlg(`<p class="tgx">انتخاب آواتار</p><p class="royal-avatar-hint">یکی از ۱۶ شخصیت ROYAL را انتخاب کن.</p><div class="royal-avatar-grid" role="group" aria-label="آواتارهای آماده">${options}</div><div class="royal-avatar-current" aria-live="polite">${selected ? "آواتار انتخاب‌شده" : "هنوز آواتاری انتخاب نشده"}</div>`, [["ذخیره آواتار", "", (modal) => {
      const choice = modal.dataset.selectedAvatar;
      if (!ROYAL_AVATARS.includes(choice)) {
        toast("ابتدا یک آواتار انتخاب کن");
        return false;
      }
      S.photo = choice;
      S.photoTg = 0;
      S.photoSet = 1;
      log("تغییر آواتار");
      save();
      syncProfile();
      setView();
    }], ["لغو", "g"]]);
    m.dataset.selectedAvatar = selected;
    const grid = m.querySelector(".royal-avatar-grid");
    grid?.addEventListener("click", (event) => {
      const option = event.target.closest("[data-avatar]");
      if (!option) return;
      m.dataset.selectedAvatar = option.dataset.avatar;
      grid.querySelectorAll("[data-avatar]").forEach((item) => {
        const active = item === option;
        item.classList.toggle("selected", active);
        item.setAttribute("aria-pressed", String(active));
      });
      const current = m.querySelector(".royal-avatar-current");
      if (current) current.textContent = `آواتار شماره ${option.querySelector("span")?.textContent || ""} انتخاب شد`;
    });
  }
  function nameDlg() {
    dlg(`<p>نام جدید</p><input id="nn" value="${esc(S.name)}" maxlength="30">`, [["تایید", "", () => {
      const v = $("#nn").value.trim();
      if (!v) return false;
      S.name = v;
      S.nameTg = 0;
      S.nameSet = 1;
      log("تغییر نام");
      save();
      syncProfile();
      setView();
    }], ["لغو", "g"]]);
  }
  function setPhoto(f) {
    if (!f) return;
    const im = new Image();
    im.onload = () => {
      const c = document.createElement("canvas");
      c.width = c.height = 256;
      const x = c.getContext("2d"), s = Math.min(im.width, im.height);
      x.drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, 256, 256);
      S.photo = c.toDataURL("image/jpeg", 0.8);
      S.photoTg = 0;
      S.photoSet = 1;
      log("تغییر عکس");
      save();
      syncProfile();
      setView();
    };
    im.src = URL.createObjectURL(f);
  }
  function supp() {
    CONFIG.SUPPORT ? window.open(CONFIG.SUPPORT, "_blank") : toast("لینک پشتیبانی هنوز تنظیم نشده");
  }
  function actv() {
    prune();
    save();
    dlg(`<p><b>فعالیت</b></p>${S.act.length ? S.act.map((a) => `<div class="li"><span>${esc(a.t)}</span><span class="sub">${a.d}</span></div>`).join("") : '<div class="empty">فعالیتی ثبت نشده.</div>'}`, [["بستن", "g"]]);
  }
  function __init6() {
    ;
    gearPath = (cx, cy, ro, ri, n) => {
      let d = "";
      const st = 2 * Math.PI / n, P = (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
      for (let i = 0; i < n; i++) {
        const a = i * st - Math.PI / 2, q = [P(ri, a - st * 0.28), P(ro, a - st * 0.17), P(ro, a + st * 0.17), P(ri, a + st * 0.28)];
        d += (i ? "L" : "M") + q.map((x) => x[0].toFixed(1) + " " + x[1].toFixed(1)).join("L");
      }
      return d + "Z";
    };
    ;
    I3 = {
      pub: '<svg viewBox="0 0 64 64"><defs><linearGradient id="p1b" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#8be9ff"/><stop offset="1" stop-color="#2b6bff"/></linearGradient><radialGradient id="p1h" cx=".35" cy=".28" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#a6efff"/><stop offset="1" stop-color="#2f7bff"/></radialGradient><linearGradient id="p1c" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#d8c8ff"/><stop offset="1" stop-color="#7a5cff"/></linearGradient><radialGradient id="p1g" cx=".35" cy=".28" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#d6c6ff"/><stop offset="1" stop-color="#7a5cff"/></radialGradient></defs><path d="M5 49c0-9 5.5-14.5 12.5-14.5S30 40 30 49z" fill="url(#p1c)"/><circle cx="17.5" cy="25" r="6.6" fill="url(#p1g)"/><path d="M34 49c0-9 5.5-14.5 12.5-14.5S59 40 59 49z" fill="url(#p1c)"/><circle cx="46.5" cy="25" r="6.6" fill="url(#p1g)"/><path d="M15 57c0-12.5 7-19.5 17-19.5S49 44.5 49 57z" fill="url(#p1b)" stroke="#1d4fd8" stroke-opacity=".25"/><circle cx="32" cy="23" r="9" fill="url(#p1h)" stroke="#1d4fd8" stroke-opacity=".2"/><ellipse cx="28.6" cy="19.2" rx="3.4" ry="2.1" fill="#fff" opacity=".75"/><path d="M21.5 50c1.2-6 5-10 9.5-11.2" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.2" stroke-linecap="round"/></svg>',
      prv: '<svg viewBox="0 0 64 64"><defs><linearGradient id="p2b" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#cdb8ff"/><stop offset="1" stop-color="#7a4dff"/></linearGradient><radialGradient id="p2h" cx=".35" cy=".28" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#dccdff"/><stop offset="1" stop-color="#8a5bff"/></radialGradient><linearGradient id="p2l" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#ffb3cf"/><stop offset="1" stop-color="#ff4f8b"/></linearGradient></defs><path d="M8 56c0-12.5 7-19.5 17-19.5S42 43.5 42 56z" fill="url(#p2b)" stroke="#5b32d6" stroke-opacity=".25"/><circle cx="25" cy="22" r="9.4" fill="url(#p2h)" stroke="#5b32d6" stroke-opacity=".2"/><ellipse cx="21.6" cy="18" rx="3.5" ry="2.1" fill="#fff" opacity=".75"/><path d="M39.5 40v-4.5a7.5 7.5 0 0 1 15 0V40" fill="none" stroke="#ffd1e2" stroke-width="3.8" stroke-linecap="round"/><rect x="35" y="39" width="24" height="19" rx="6" fill="url(#p2l)" stroke="#b81f5c" stroke-opacity=".3"/><rect x="37.5" y="41" width="19" height="3.2" rx="1.6" fill="#fff" opacity=".4"/><circle cx="47" cy="47.5" r="2.7" fill="#8a1c4b"/><rect x="45.9" y="48" width="2.2" height="5.2" rx="1.1" fill="#8a1c4b"/></svg>',
      game: '<svg viewBox="0 0 64 64"><defs><linearGradient id="p3b" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#ffa0bd"/><stop offset=".55" stop-color="#ff5f84"/><stop offset="1" stop-color="#ff8a4c"/></linearGradient><radialGradient id="p3c" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#8fe9ff"/><stop offset="1" stop-color="#1fa8ff"/></radialGradient><radialGradient id="p3y" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#ffe38a"/><stop offset="1" stop-color="#ffb000"/></radialGradient><radialGradient id="p3g" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#a6ffd0"/><stop offset="1" stop-color="#1fcf7a"/></radialGradient><radialGradient id="p3p" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#ffd1e6"/><stop offset="1" stop-color="#ff6fa8"/></radialGradient></defs><path d="M17 20H47a12 12 0 0 1 11.6 15l-3.6 13a8 8 0 0 1-13.3 3.6L38.5 46H25.5l-3.2 5.6A8 8 0 0 1 9 48L5.4 35A12 12 0 0 1 17 20z" fill="url(#p3b)" stroke="#c63a63" stroke-opacity=".3"/><ellipse cx="32" cy="24.5" rx="20" ry="3.4" fill="#fff" opacity=".32"/><g fill="#9b1d45" opacity=".35"><rect x="16.6" y="32.6" width="10.4" height="3.8" rx="1.4"/><rect x="19.9" y="29.3" width="3.8" height="10.4" rx="1.4"/></g><g fill="#fff"><rect x="15.8" y="31.6" width="10.4" height="3.8" rx="1.4"/><rect x="19.1" y="28.3" width="3.8" height="10.4" rx="1.4"/></g><circle cx="44" cy="29.5" r="2.9" fill="url(#p3c)"/><circle cx="50" cy="34.5" r="2.9" fill="url(#p3y)"/><circle cx="44" cy="39.5" r="2.9" fill="url(#p3g)"/><circle cx="38" cy="34.5" r="2.9" fill="url(#p3p)"/><circle cx="30" cy="31.5" r="1.3" fill="#fff" opacity=".75"/><circle cx="34" cy="31.5" r="1.3" fill="#fff" opacity=".75"/></svg>',
      set: '<svg viewBox="0 0 64 64"><defs><radialGradient id="p4g" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fff2b8"/><stop offset=".35" stop-color="#ffc247"/><stop offset="1" stop-color="#ff7a1a"/></radialGradient><linearGradient id="p4h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a3208"/><stop offset="1" stop-color="#ffd593"/></linearGradient></defs><path d="' + gearPath(32, 32, 28, 21, 8) + '" fill="url(#p4g)" stroke="#e0650f" stroke-width="1.6" stroke-linejoin="round" stroke-opacity=".5"/><circle cx="32" cy="32" r="14.5" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/><circle cx="32" cy="32" r="9.2" fill="url(#p4h)"/><path d="M17 23a17 17 0 0 1 12-9" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2.4" stroke-linecap="round"/></svg>'
    };
    ;
    I4 = {
      pub: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8.5" r="3.2"/><path d="M3 19.5c0-3.2 2.7-5 6-5s6 1.8 6 5"/><circle cx="17.2" cy="9.5" r="2.4"/><path d="M16.8 14.6c2.6.1 4.2 1.6 4.2 4"/></svg>',
      prv: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.6"/><path d="M4.8 19.6c0-3.6 3.2-5.6 7.2-5.6s7.2 2 7.2 5.6"/></svg>',
      game: '<svg viewBox="0 0 24 24"><path d="M7.5 7.5h9a4.2 4.2 0 0 1 4.1 3.3l.9 4.2a2.7 2.7 0 0 1-4.6 2.3l-2-2.1H9.1l-2 2.1A2.7 2.7 0 0 1 2.5 15l.9-4.2a4.2 4.2 0 0 1 4.1-3.3Z"/><path d="M8 10.6v3.2M6.4 12.2h3.2"/><path d="M15.6 11.4h.01M17.8 13.4h.01" stroke-width="2.4"/></svg>',
      set: '<svg viewBox="0 0 24 24"><path d="M4 7h8.5M17.5 7H20M4 17h2.5M11.5 17H20"/><circle cx="15" cy="7" r="2.5"/><circle cx="9" cy="17" r="2.5"/></svg>'
    };
    ;
    NC = { pub: "#14b8c4", prv: "#8b5cf6", game: "#10b981", set: "#8b8fa0" };
    ;
    NC2 = NC;
    ;
    NETT = 0;
    ;
    TAPK = "";
    ;
    MAFIA_ORIGIN = "https://royale-4yeh.onrender.com";
    window.addEventListener("message", async (e) => {
      if (e.origin !== MAFIA_ORIGIN || !e.data || e.data.type !== "mafia-ready" || !sharedAuthClient) return;
      try {
        const { data } = await sharedAuthClient.auth.getSession();
        const ss = data.session;
        if (ss) e.source.postMessage({ type: "vc-session", access_token: ss.access_token, refresh_token: ss.refresh_token }, MAFIA_ORIGIN);
        mafiaTheme();
      } catch (err) {
      }
    });
  }
  Object.defineProperty(globalThis, "gearPath", { configurable: true, get: () => gearPath });
  Object.defineProperty(globalThis, "I3", { configurable: true, get: () => I3 });
  Object.defineProperty(globalThis, "I4", { configurable: true, get: () => I4 });
  Object.defineProperty(globalThis, "NC", { configurable: true, get: () => NC });
  Object.defineProperty(globalThis, "NC2", { configurable: true, get: () => NC2 });
  Object.defineProperty(globalThis, "netRow", { configurable: true, get: () => netRow, set: (v) => {
    netRow = v;
  } });
  Object.defineProperty(globalThis, "netLine", { configurable: true, get: () => netLine, set: (v) => {
    netLine = v;
  } });
  Object.defineProperty(globalThis, "NETT", { configurable: true, get: () => NETT, set: (v) => {
    NETT = v;
  } });
  Object.defineProperty(globalThis, "netProbe", { configurable: true, get: () => netProbe, set: (v) => {
    netProbe = v;
  } });
  Object.defineProperty(globalThis, "TAPK", { configurable: true, get: () => TAPK, set: (v) => {
    TAPK = v;
  } });
  Object.defineProperty(globalThis, "nav", { configurable: true, get: () => nav, set: (v) => {
    nav = v;
  } });
  Object.defineProperty(globalThis, "go", { configurable: true, get: () => go, set: (v) => {
    go = v;
  } });
  Object.defineProperty(globalThis, "render", { configurable: true, get: () => render, set: (v) => {
    render = v;
  } });
  Object.defineProperty(globalThis, "gameView", { configurable: true, get: () => gameView, set: (v) => {
    gameView = v;
  } });
  Object.defineProperty(globalThis, "launchMafia", { configurable: true, get: () => launchMafia, set: (v) => {
    launchMafia = v;
  } });
  Object.defineProperty(globalThis, "MAFIA_ORIGIN", { configurable: true, get: () => MAFIA_ORIGIN });
  Object.defineProperty(globalThis, "closeMafia", { configurable: true, get: () => closeMafia, set: (v) => {
    closeMafia = v;
  } });
  Object.defineProperty(globalThis, "pubView", { configurable: true, get: () => pubView, set: (v) => {
    pubView = v;
  } });
  Object.defineProperty(globalThis, "loadPrv", { configurable: true, get: () => loadPrv, set: (v) => {
    loadPrv = v;
  } });
  Object.defineProperty(globalThis, "prvView", { configurable: true, get: () => prvView, set: (v) => {
    prvView = v;
  } });
  Object.defineProperty(globalThis, "sendReq", { configurable: true, get: () => sendReq, set: (v) => {
    sendReq = v;
  } });
  Object.defineProperty(globalThis, "ansReq", { configurable: true, get: () => ansReq, set: (v) => {
    ansReq = v;
  } });
  Object.defineProperty(globalThis, "setView", { configurable: true, get: () => setView, set: (v) => {
    setView = v;
  } });
  Object.defineProperty(globalThis, "editMenu", { configurable: true, get: () => editMenu, set: (v) => {
    editMenu = v;
  } });
  Object.defineProperty(globalThis, "nameDlg", { configurable: true, get: () => nameDlg, set: (v) => {
    nameDlg = v;
  } });
  Object.defineProperty(globalThis, "setPhoto", { configurable: true, get: () => setPhoto, set: (v) => {
    setPhoto = v;
  } });
  Object.defineProperty(globalThis, "supp", { configurable: true, get: () => supp, set: (v) => {
    supp = v;
  } });
  Object.defineProperty(globalThis, "actv", { configurable: true, get: () => actv, set: (v) => {
    actv = v;
  } });

  // src/app/21-presence.ts
  var RT;
  var PRES;
  var ONL;
  var RING;
  var RINGT;
  var ACX;
  var ringStop;
  var lastWhere;
  var myWhere;
  var whereText;
  var MEL;
  function audioCtx() {
    try {
      ACX = ACX || new (window.AudioContext || window.webkitAudioContext)();
      if (ACX.state == "suspended") ACX.resume();
      return ACX;
    } catch (e) {
      return null;
    }
  }
  function playMelody() {
    const c = audioCtx();
    if (!c) return;
    let t = c.currentTime + 0.05;
    for (const [f, d] of MEL) {
      const o = c.createOscillator(), g = c.createGain();
      o.type = "triangle";
      o.frequency.value = f;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.32, t + 0.02);
      g.gain.exponentialRampToValueAtTime(1e-3, t + d * 0.95);
      o.connect(g).connect(c.destination);
      o.start(t);
      o.stop(t + d);
      t += d;
    }
  }
  function ringStart() {
    ringEnd();
    playMelody();
    RINGT = setInterval(() => {
      playMelody();
      try {
        navigator.vibrate && navigator.vibrate([300, 200, 300]);
      } catch (e) {
      }
    }, 3600);
    ringStop = setTimeout(() => ringMissed(), 35e3);
  }
  function ringEnd() {
    clearInterval(RINGT);
    clearTimeout(ringStop);
    RINGT = null;
  }
  function ringBar() {
    let b = document.getElementById("ringBar");
    if (b) return b;
    const st = document.createElement("style");
    st.textContent = `#ringBar{position:fixed;top:14px;right:0;z-index:99999;display:flex;align-items:center;gap:10px;max-width:92vw;padding:10px 12px 10px 14px;background:#17171c;border:1px solid #2c2c36;border-right:0;border-radius:18px 0 0 18px;box-shadow:0 8px 28px #000a;transform:translateX(110%);transition:transform .35s cubic-bezier(.2,.9,.3,1)}#ringBar.show{transform:none}#ringBar .rb-t{flex:1;min-width:0;color:#fff}#ringBar .rb-t b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#ringBar .rb-t span{font-size:12px;opacity:.7}#ringBar button{width:46px;height:46px;border:0;border-radius:50%;display:grid;place-items:center;cursor:pointer;flex:none}#ringBar .ok{background:#22c55e}#ringBar .no{background:#ef4444}#ringBar svg{width:22px;height:22px;fill:#fff}#ringBar .rb-av{width:42px;height:42px;border-radius:50%;background:#2c2c36 center/cover;display:grid;place-items:center;color:#fff;font-weight:700;flex:none}.onl{position:relative;display:inline-block}.onl::after{content:"";position:absolute;top:1px;right:1px;width:12px;height:12px;border-radius:50%;background:#2ee66b;border:2px solid #111}`;
    document.head.append(st);
    b = document.createElement("div");
    b.id = "ringBar";
    b.innerHTML = `<div class="rb-av"></div><div class="rb-t"><b></b><span></span></div><button class="no" aria-label="قطع"><svg viewBox="0 0 24 24"><path d="M12 9c-3.2 0-6.2 1-8.4 2.9-.5.5-.6 1.3-.1 1.9l1.4 1.8c.4.5 1 .6 1.6.4l2.6-1c.4-.2.7-.6.7-1v-1.7c1.3-.4 2.7-.4 4.4 0v1.7c0 .4.3.8.7 1l2.6 1c.6.2 1.2.1 1.6-.4l1.4-1.8c.5-.6.4-1.4-.1-1.9C18.200 10 15.200 9 12 9z"/></svg></button><button class="ok" aria-label="جواب"><svg viewBox="0 0 24 24"><path d="M6.600 10.800c1.400 2.800 3.800 5.100 6.600 6.600l2.200-2.200c.3-.3.7-.4 1-.2 1.100.4 2.300.6 3.600.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.600 21 3 13.400 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.300.2 2.500.6 3.600.1.3 0 .7-.2 1l-2.300 2.200z"/></svg></button>`;
    document.body.append(b);
    b.querySelector(".no").onclick = ringDecline;
    b.querySelector(".ok").onclick = ringAccept;
    return b;
  }
  function ringShow(c) {
    RING = c;
    const b = ringBar(), av = b.querySelector(".rb-av");
    av.textContent = "";
    av.style.backgroundImage = "";
    if (/^(https:|data:image\/)/.test(c.photo || "")) av.style.backgroundImage = `url("${String(c.photo).replace(/"/g, "%22")}")`;
    else av.textContent = (c.name || "?")[0];
    b.querySelector("b").textContent = c.name || "تماس ورودی";
    b.querySelector("span").textContent = "تماس صوتی ویسکال…";
    requestAnimationFrame(() => b.classList.add("show"));
    ringStart();
  }
  function ringHide() {
    ringEnd();
    RING = null;
    document.getElementById("ringBar")?.classList.remove("show");
  }
  function ringMissed() {
    const c = RING;
    ringHide();
    if (c) toast("تماس بی‌پاسخ از " + (c.name || ""));
  }
  function ringAccept() {
    const c = RING;
    if (!c) return;
    ringHide();
    sendTo(c.from, "answer", {});
    closeMafia();
    if (R) exit();
    setTimeout(() => enterRoom({ id: c.room, role: "member", priv: 1 }), 0);
  }
  function ringDecline() {
    const c = RING;
    if (!c) return;
    const w = myWhere();
    ringHide();
    sendTo(c.from, "decline", { reason: whereText(w) || "تماس را قطع کرد" });
  }
  function sendTo(peer, event, payload) {
    if (!RT) return;
    const ch = RT.channel("u-" + peer);
    ch.subscribe((s) => {
      if (s == "SUBSCRIBED") {
        ch.send({ type: "broadcast", event, payload }).finally(() => setTimeout(() => RT.removeChannel(ch), 800));
      }
    });
  }
  async function callContact(id) {
    const c = S.contacts.find((x) => x.id == id);
    if (!c) return;
    const room = "dm-" + [S.id, c.id].sort().join("-");
    if (!await RY2.gate()) return;
    if (ONL.has(c.id)) {
      sendTo(c.id, "ring", { from: S.id, name: S.name, photo: S.photo, room });
      toast("در حال زنگ زدن به " + c.name + "…");
    } else toast(c.name + " آنلاین نیست");
    enterRoom({ id: room, role: "member", priv: 1, host: 1 });
  }
  function initRT() {
    try {
      if (!window.supabase?.createClient || !S.id) return;
      RT = window.supabase.createClient(CONFIG.SB_URL, CONFIG.SB_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
      const mine = RT.channel("u-" + S.id);
      mine.on("broadcast", { event: "ring" }, ({ payload: p }) => {
        if (!p || !p.from || p.from == S.id || !/^dm-[\w-]+$/.test(p.room || "")) return;
        if (RING) return;
        ringShow(p);
      }).on("broadcast", { event: "decline" }, ({ payload: p }) => toast(p && p.reason || "تماس را قطع کرد")).on("broadcast", { event: "answer" }, () => {
      }).subscribe();
      PRES = RT.channel("vc-online", { config: { presence: { key: S.id } } });
      PRES.on("presence", { event: "sync" }, () => {
        const st = PRES.presenceState();
        ONL = new Map(Object.entries(st).map(([k, v]) => [k, (v[0] || {}).where || "vc"]));
        if (S.tab === "prv" && window.draw2) window.draw2();
      }).subscribe((s) => {
        if (s == "SUBSCRIBED") {
          lastWhere = myWhere();
          PRES.track({ where: lastWhere });
        }
      });
      setInterval(() => {
        if (!PRES) return;
        const w = myWhere();
        if (w != lastWhere) {
          lastWhere = w;
          PRES.track({ where: w });
        }
      }, 3e3);
    } catch (e) {
      console.warn("حضور آنلاین فعال نشد", e);
    }
  }
  function __init7() {
    ;
    RT = null;
    ;
    PRES = null;
    ;
    ONL = /* @__PURE__ */ new Map();
    ;
    RING = null;
    ;
    RINGT = null;
    ;
    ACX = null;
    ;
    ringStop = 0;
    ;
    lastWhere = "";
    ;
    myWhere = () => document.getElementById("gnFrame")?.classList.contains("open") ? "mafia" : R ? "room" : "vc";
    ;
    whereText = (w) => w == "mafia" ? "در حال بازی مافیا رویال است" : w == "room" || w == "vc" ? "در ویسکال است" : "";
    document.addEventListener("pointerdown", () => audioCtx(), { once: true });
    ;
    MEL = [[659.25, 0.17], [587.33, 0.17], [369.99, 0.34], [415.3, 0.34], [554.37, 0.17], [493.88, 0.17], [293.66, 0.34], [329.63, 0.34], [493.88, 0.17], [440, 0.17], [277.18, 0.34], [329.63, 0.34], [440, 0.8]];
  }
  Object.defineProperty(globalThis, "RT", { configurable: true, get: () => RT, set: (v) => {
    RT = v;
  } });
  Object.defineProperty(globalThis, "PRES", { configurable: true, get: () => PRES, set: (v) => {
    PRES = v;
  } });
  Object.defineProperty(globalThis, "ONL", { configurable: true, get: () => ONL, set: (v) => {
    ONL = v;
  } });
  Object.defineProperty(globalThis, "RING", { configurable: true, get: () => RING, set: (v) => {
    RING = v;
  } });
  Object.defineProperty(globalThis, "RINGT", { configurable: true, get: () => RINGT, set: (v) => {
    RINGT = v;
  } });
  Object.defineProperty(globalThis, "ACX", { configurable: true, get: () => ACX, set: (v) => {
    ACX = v;
  } });
  Object.defineProperty(globalThis, "ringStop", { configurable: true, get: () => ringStop, set: (v) => {
    ringStop = v;
  } });
  Object.defineProperty(globalThis, "lastWhere", { configurable: true, get: () => lastWhere, set: (v) => {
    lastWhere = v;
  } });
  Object.defineProperty(globalThis, "myWhere", { configurable: true, get: () => myWhere });
  Object.defineProperty(globalThis, "whereText", { configurable: true, get: () => whereText });
  Object.defineProperty(globalThis, "audioCtx", { configurable: true, get: () => audioCtx, set: (v) => {
    audioCtx = v;
  } });
  Object.defineProperty(globalThis, "MEL", { configurable: true, get: () => MEL });
  Object.defineProperty(globalThis, "playMelody", { configurable: true, get: () => playMelody, set: (v) => {
    playMelody = v;
  } });
  Object.defineProperty(globalThis, "ringStart", { configurable: true, get: () => ringStart, set: (v) => {
    ringStart = v;
  } });
  Object.defineProperty(globalThis, "ringEnd", { configurable: true, get: () => ringEnd, set: (v) => {
    ringEnd = v;
  } });
  Object.defineProperty(globalThis, "ringBar", { configurable: true, get: () => ringBar, set: (v) => {
    ringBar = v;
  } });
  Object.defineProperty(globalThis, "ringShow", { configurable: true, get: () => ringShow, set: (v) => {
    ringShow = v;
  } });
  Object.defineProperty(globalThis, "ringHide", { configurable: true, get: () => ringHide, set: (v) => {
    ringHide = v;
  } });
  Object.defineProperty(globalThis, "ringMissed", { configurable: true, get: () => ringMissed, set: (v) => {
    ringMissed = v;
  } });
  Object.defineProperty(globalThis, "ringAccept", { configurable: true, get: () => ringAccept, set: (v) => {
    ringAccept = v;
  } });
  Object.defineProperty(globalThis, "ringDecline", { configurable: true, get: () => ringDecline, set: (v) => {
    ringDecline = v;
  } });
  Object.defineProperty(globalThis, "sendTo", { configurable: true, get: () => sendTo, set: (v) => {
    sendTo = v;
  } });
  Object.defineProperty(globalThis, "callContact", { configurable: true, get: () => callContact, set: (v) => {
    callContact = v;
  } });
  Object.defineProperty(globalThis, "initRT", { configurable: true, get: () => initRT, set: (v) => {
    initRT = v;
  } });

  // src/app/10-settings.ts
  var roomLink;
  var JP;
  function sheet() {
    const old = $(".sheet");
    if (old) {
      R.sp = "";
      return old.remove();
    }
    const adm = isAdm(), own = me().role == "owner";
    const tg = (l, on, fn) => `<div class="li"><span>${l}</span><div class="tg ${on ? "on" : ""}" onclick="${fn};this.classList.toggle('on')"></div></div>`;
    const h = document.createElement("div");
    h.className = "sheet";
    if (R.sp == "q") h.innerHTML = qPanel();
    else h.innerHTML = `${people()}<div class="li bar" onclick="chatSet()"><span>تنظیمات چت</span><span class="sub">›</span></div>${netLine()}${tg("حذف نویز", R.ns, "toggleNS()")}${tg("حالت هدفون (کیفیت بهتر صدا)", R.hp, "toggleHP()")}${globalThis.aqRow()}<div class="li"><span>حالت روز</span><span class="thr"><i class="th gold${S.theme == "gold" ? " on" : ""}" onclick="setTh('gold')"></i><i class="th cosmos${S.theme == "cosmos" ? " on" : ""}" onclick="setTh('cosmos')"></i><i class="th rainbow${S.theme == "rainbow" ? " on" : ""}" onclick="setTh('rainbow')"></i><div class="tg ${$("#room").classList.contains("day") ? "on" : ""}" onclick="$('#room').classList.toggle('day');this.classList.toggle('on')"></div></span></div>
 
 <div class="li"><span>لینک اتاق</span><button onclick="copyLink()">کپی</button></div>
 ${adm ? `<h3>مدیریت</h3><div class="li"><span>صف (بازی دسته‌جمعی)</span><button onclick="qOpen()">صف</button></div><div class="li"><span>دعوت با آیدی</span></div><div style="display:flex;gap:6px"><input id="iv" placeholder="آیدی دوست"><button class="btn" onclick="invite()">دعوت</button></div>
 <div class="li"><span>همه (به‌جز مدیران)</span><span><button onclick="muteAll(1)">سکوت همه</button><button onclick="muteAll(0)">آزادسازی همه</button></span></div>
 ${tg("جستجو برای اعضا", R.mem, "R.mem=!R.mem;bc({t:'mem',v:R.mem})")}
 <h3>اعضا</h3>${[...R.M.values()].filter((p) => !p.me).map((p) => `<div class="li"><span>${esc(p.name)}${p.role == "admin" ? " ⭐" : ""}</span><span>${own && p.role == "admin" ? `<button onclick="rmAdm('${p.id}')">حذف مدیری</button>` : own && p.role != "owner" ? `<button onclick="mkAdm('${p.id}')">مدیر کن</button>` : ""}${p.role != "owner" ? `<button onclick="${p.blk ? "unmuteOne" : "muteOne"}('${p.id}')">${p.blk ? "آزادسازی" : "سکوت"}</button>` : ""}</span></div>`).join("") || '<div class="sub">عضو دیگری در اتاق نیست.</div>'}
 ` : ""}`;
    $("#room").append(h);
  }
  function people() {
    const a = [...R.M.values()];
    return `<div class="ppl"><div class="ph"><b>در کال</b><span class="pc">${a.length} نفر</span></div><div class="pg">${a.map((p) => `<div class="pp2" data-id="${p.id}"><div class="ppav">${avh(p.name, p.photo)}${p.role == "owner" ? '<i class="bdg o">' + CK + "</i>" : p.role == "admin" ? '<i class="bdg">' + CK + "</i>" : ""}</div><span>${esc(p.name)}</span></div>`).join("")}</div></div>`;
  }
  async function applyMicConstraints() {
    const tracks = R.stream ? R.stream.getAudioTracks() : [];
    const track = tracks.find((t) => t.readyState === "live");
    if (track && track.applyConstraints) {
      try {
        await track.applyConstraints({ echoCancellation: !R.hp, noiseSuppression: R.ns, autoGainControl: false });
      } catch (e) {
      }
    }
    const pub = R.lk && R.lk.localParticipant && R.lk.localParticipant.getTrackPublication ? R.lk.localParticipant.getTrackPublication("microphone") : null;
    const liveTrack = pub && pub.track && pub.track.mediaStreamTrack;
    if (liveTrack && liveTrack.applyConstraints) {
      try {
        await liveTrack.applyConstraints({ echoCancellation: !R.hp, noiseSuppression: R.ns, autoGainControl: false });
      } catch (e) {
      }
    }
  }
  function toggleHP() {
    R.hp = !R.hp;
    applyMicConstraints();
  }
  function toggleNS() {
    R.ns = !R.ns;
    applyMicConstraints();
  }
  function joinPrompt(id) {
    if (JP || R) return;
    JP = 1;
    dlg("<p>به این اتاق وارد می‌شوید؟</p>", [["لغو", "g", () => {
      JP = 0;
    }], ["ورود", "", () => {
      JP = 0;
      setTimeout(() => enterRoom({ id, role: "member" }), 0);
    }]]);
  }
  function copyLink() {
    const l = roomLink();
    (navigator.clipboard ? navigator.clipboard.writeText(l) : Promise.reject()).then(() => toast("لینک کپی شد"), () => dlg(`<p>لینک اتاق</p><input value="${l}" onfocus="this.select()">`, [["بستن", "g"]]));
  }
  async function invite() {
    const id = $("#iv").value.trim();
    if (!id) return;
    try {
      const u = await findUser(id, sb);
      if (!u.length) return toast("کاربری با این آیدی پیدا نشد");
      await sb("vc_invites", jb({ room: R.id, from_id: S.id, from_name: S.name, to_id: u[0].id }));
      toast("دعوت ارسال شد");
      $("#iv").value = "";
    } catch (e) {
      toast(e.message);
    }
  }
  function setChat() {
    R.chatOff = !R.chatOff;
    bc({ t: "chatoff", v: R.chatOff });
  }
  function muteAll(v) {
    bc({ t: v ? "muteall" : "unmuteall" });
    R.M.forEach((p) => {
      if (!p.me && !["owner", "admin"].includes(p.role)) p.blk = !!v;
    });
    toast(v ? "همه ساکت شدند" : "همه آزاد شدند");
    reSheet();
  }
  function muteOne(id) {
    bc({ t: "mute", id });
    R.M.get(id).blk = true;
    reSheet();
  }
  function unmuteOne(id) {
    bc({ t: "unmute", id });
    R.M.get(id).blk = false;
    reSheet();
  }
  async function rmAdm(id) {
    if (!await RY2.setAdmin(id, "remove")) return;
    R.M.get(id).role = "member";
    bc({ t: "unadmin", id });
    drawMem();
    reSheet();
  }
  function reSheet() {
    const o = $(".sheet");
    if (o) {
      o.remove();
      sheet();
    }
  }
  async function mkAdm(id) {
    if (!await RY2.setAdmin(id, "add")) return;
    R.M.get(id).role = "admin";
    bc({ t: "admin", id });
    drawMem();
    $(".sheet") && $(".sheet").remove();
    sheet();
  }
  function __init8() {
    ;
    roomLink = () => CONFIG.TG_LINK ? CONFIG.TG_LINK + (CONFIG.TG_LINK.includes("?") ? "&" : "?") + "startapp=room-" + R.id : location.href.split("#")[0] + "#room-" + R.id;
    ;
    JP = 0;
  }
  Object.defineProperty(globalThis, "sheet", { configurable: true, get: () => sheet, set: (v) => {
    sheet = v;
  } });
  Object.defineProperty(globalThis, "people", { configurable: true, get: () => people, set: (v) => {
    people = v;
  } });
  Object.defineProperty(globalThis, "applyMicConstraints", { configurable: true, get: () => applyMicConstraints, set: (v) => {
    applyMicConstraints = v;
  } });
  Object.defineProperty(globalThis, "toggleHP", { configurable: true, get: () => toggleHP, set: (v) => {
    toggleHP = v;
  } });
  Object.defineProperty(globalThis, "toggleNS", { configurable: true, get: () => toggleNS, set: (v) => {
    toggleNS = v;
  } });
  Object.defineProperty(globalThis, "roomLink", { configurable: true, get: () => roomLink });
  Object.defineProperty(globalThis, "JP", { configurable: true, get: () => JP, set: (v) => {
    JP = v;
  } });
  Object.defineProperty(globalThis, "joinPrompt", { configurable: true, get: () => joinPrompt, set: (v) => {
    joinPrompt = v;
  } });
  Object.defineProperty(globalThis, "copyLink", { configurable: true, get: () => copyLink, set: (v) => {
    copyLink = v;
  } });
  Object.defineProperty(globalThis, "invite", { configurable: true, get: () => invite, set: (v) => {
    invite = v;
  } });
  Object.defineProperty(globalThis, "setChat", { configurable: true, get: () => setChat, set: (v) => {
    setChat = v;
  } });
  Object.defineProperty(globalThis, "muteAll", { configurable: true, get: () => muteAll, set: (v) => {
    muteAll = v;
  } });
  Object.defineProperty(globalThis, "muteOne", { configurable: true, get: () => muteOne, set: (v) => {
    muteOne = v;
  } });
  Object.defineProperty(globalThis, "unmuteOne", { configurable: true, get: () => unmuteOne, set: (v) => {
    unmuteOne = v;
  } });
  Object.defineProperty(globalThis, "rmAdm", { configurable: true, get: () => rmAdm, set: (v) => {
    rmAdm = v;
  } });
  Object.defineProperty(globalThis, "reSheet", { configurable: true, get: () => reSheet, set: (v) => {
    reSheet = v;
  } });
  Object.defineProperty(globalThis, "mkAdm", { configurable: true, get: () => mkAdm, set: (v) => {
    mkAdm = v;
  } });

  // src/app/20-bootstrap.ts
  async function bootstrapVoicecall() {
    if (/^#room-[\w-]+$/.test(location.hash)) joinPrompt(location.hash.slice(6));
    document.title = appName();
    applyTh();
    prune();
    render();
    try {
      await Promise.race([initSharedIdentity(), new Promise((r) => setTimeout(r, 8e3))]);
    } catch (e) {
    }
    syncProfile();
    loadThemes();
    initRT();
    if (!sharedIdentityReady) console.warn("برای فعال‌شدن ورود مشترک، Anonymous Sign-ins را در Supabase پروژه مافیا فعال کنید.");
    if (!R && S.tab === "pub") pubView();
    setInterval(() => {
      prune();
      if (S.tab === "pub" && !R) pubView();
    }, 3e4);
  }
  function __init9() {
  }
  Object.defineProperty(globalThis, "bootstrapVoicecall", { configurable: true, get: () => bootstrapVoicecall, set: (v) => {
    bootstrapVoicecall = v;
  } });

  // src/app/23-member-volume.ts
  var VOLX;
  function pfClose() {
    const o = document.getElementById("pfo");
    if (o) o.remove();
  }
  function pfOpen(id) {
    if (!R || !id) return;
    pfClose();
    const p = R.M.get(id);
    if (!p) return;
    const self = id == S.id;
    const o = document.createElement("div");
    o.id = "pfo";
    o.className = "pfo";
    o.innerHTML = `<div class="pfw"><div class="pfc">${avh(p.name, p.photo)}</div>${self ? "" : `<button class="pfs" type="button" aria-label="صدا"><svg viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5h3.2L11 5.5v13l-4.8-4H3z"/><path d="M14.5 9.2a4 4 0 010 5.6M17.2 6.6a8 8 0 010 10.8"/></svg></button>`}</div><div class="pfn">${esc(p.name)}</div>
 ${self ? "" : `<div class="pfv" hidden><span class="pfp"></span><input type="range" min="1" max="200" step="1"><button class="pfx" type="button" aria-label="بستن">×</button></div>`}`;
    const pct = o.querySelector(".pfp"), rg = o.querySelector("input"), vb = o.querySelector(".pfv");
    if (rg) {
      const v = VOLX.get(id);
      rg.value = v;
      pct.textContent = v + "%";
      rg.oninput = () => {
        pct.textContent = VOLX.set(id, rg.value) + "%";
      };
      o.querySelector(".pfs").onclick = (e) => {
        e.stopPropagation();
        vb.hidden = !vb.hidden;
      };
      o.querySelector(".pfx").onclick = (e) => {
        e.stopPropagation();
        vb.hidden = true;
      };
    }
    o.onclick = (e) => {
      if (e.target.closest(".pfs,.pfv")) return;
      pfClose();
    };
    document.body.append(o);
  }
  function __init10() {
    ;
    VOLX = {
      m: /* @__PURE__ */ new Map(),
      get(id) {
        const v = (S.vols || {})[id];
        return v >= 1 && v <= 200 ? v : 100;
      },
      set(id, v) {
        v = Math.max(1, Math.min(200, Math.round(+v) || 100));
        if (!S.vols) S.vols = {};
        if (v == 100) delete S.vols[id];
        else S.vols[id] = v;
        save();
        this.apply(id);
        return v;
      },
      reg(id, tr, el) {
        this.unreg(id);
        this.m.set(id, { tr, el, src: null, g: null });
        this.apply(id);
      },
      unreg(id) {
        const o = this.m.get(id);
        if (!o) return;
        try {
          o.src && o.src.disconnect();
          o.g && o.g.disconnect();
        } catch (e) {
        }
        this.m.delete(id);
      },
      apply(id) {
        const o = this.m.get(id);
        if (!o) return;
        const v = this.get(id);
        if (v <= 100) {
          if (o.g) {
            try {
              o.src.disconnect();
              o.g.disconnect();
            } catch (e) {
            }
            o.src = o.g = null;
          }
          o.el.muted = false;
          o.el.volume = v / 100;
          return;
        }
        try {
          const c = audioCtx(), ms = o.tr.mediaStreamTrack;
          if (!c || !ms) throw 0;
          if (!o.g) {
            o.src = c.createMediaStreamSource(new MediaStream([ms]));
            o.g = c.createGain();
            o.src.connect(o.g);
            // محدودکننده تا تقویت زیاد، صدا را خیلی خراب نکند
          const lim = c.createDynamicsCompressor();
          lim.threshold.value = -6;
          lim.ratio.value = 12;
          o.g.connect(lim);
          lim.connect(c.destination);
          }
          o.g.gain.value = 1 + (v - 100) / 50;
        c.resume && c.resume().catch(() => {
        });
          o.el.muted = true;
        } catch (e) {
          o.g = o.src = null;
          o.el.muted = false;
          o.el.volume = 1;
        }
      }
    };
    document.addEventListener("click", (e) => {
      const c = e.target.closest && e.target.closest("#mem .chip,.pp2[data-id]");
      if (!c || !R || !c.dataset.id) return;
      pfOpen(c.dataset.id);
    });
    initI18n();
    initTilt();
    bootstrapVoicecall();
    setTimeout(() => loadLK().catch(() => {
    }), 800);
  }
  Object.defineProperty(globalThis, "VOLX", { configurable: true, get: () => VOLX });
  Object.defineProperty(globalThis, "pfClose", { configurable: true, get: () => pfClose, set: (v) => {
    pfClose = v;
  } });
  Object.defineProperty(globalThis, "pfOpen", { configurable: true, get: () => pfOpen, set: (v) => {
    pfOpen = v;
  } });

  // src/app/13-fun.ts
  var PIPS;
  var face;
  var px;
  var DINO;
  var MAN;
  var rid;
  function showDice(name, v) {
    const z = $("#dz");
    if (!z) return;
    clearInterval(R.dt);
    clearTimeout(R.dh);
    z.innerHTML = `<div class="dcube roll" id="dc"></div><div><div class="dnm">${esc(name)}</div><div class="dnum" id="dnum">…</div></div>`;
    z.classList.add("show");
    let k = 0;
    R.dt = setInterval(() => {
      const c = $("#dc");
      if (!c) return clearInterval(R.dt);
      if (++k > 10) {
        clearInterval(R.dt);
        c.classList.remove("roll");
        c.innerHTML = face(v);
        $("#dnum").textContent = v.toLocaleString(LOC());
      } else c.innerHTML = face(1 + Math.floor(Math.random() * 6));
    }, 90);
    R.dh = setTimeout(() => {
      const z2 = $("#dz");
      if (z2) z2.classList.remove("show");
    }, 1e4);
  }
  function rollDice() {
    if (!R.q || R.q.mode != "dice") return;
    if (!(qCtl() || R.q.allow == S.id)) return toast("نوبت تو نیست؛ منتظر تایید گرداننده");
    const v = 1 + crypto.getRandomValues(new Uint32Array(1))[0] % 6;
    showDice(S.name, v);
    bc({ t: "dice", v, n: S.name });
    if (!qCtl() && R.q.allow == S.id) {
      R.q.allow = null;
      bc({ t: "qa" });
      qRender();
    }
  }
  function critter() {
    const d = document.createElement("div"), dir = Math.random() < 0.5 ? 1 : -1;
    d.className = "crit";
    d.style.top = 30 + Math.random() * 35 + "%";
    d.style.setProperty("--x0", dir > 0 ? "-60px" : "calc(100vw + 20px)");
    d.style.setProperty("--x1", dir > 0 ? "calc(100vw + 20px)" : "-60px");
    d.innerHTML = `<div style="transform:scaleX(${dir > 0 ? 1 : -1})">${Math.random() < 0.5 ? DINO : MAN}</div>`;
    d.addEventListener("animationend", () => d.remove());
    document.body.append(d);
  }
  function okPh(p) {
    return typeof p == "string" && p.length < 8e4 && (/^(https:\/\/|data:image\/(jpeg|png|webp|gif);base64,)/.test(p) || /^\.\/av-(0[1-9]|1[0-6])\.webp$/.test(p));
  }
  function okUrl(u) {
    return typeof u == "string" && u.length <= 500 && /^https:\/\/[^\s"'<>\\]+$/.test(u);
  }
  function __init11() {
    ;
    PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
    ;
    face = (n) => [...Array(9)].map((_, i) => `<i class="${PIPS[n].includes(i) ? "p" : ""}"></i>`).join("");
    ;
    px = (rows, oy) => rows.map((r, y) => [...r].map((ch, x) => ch == "X" ? `<rect x="${x}" y="${y + oy}" width="1" height="1"/>` : "").join("")).join("");
    ;
    DINO = '<svg viewBox="0 0 14 16" width="36" height="41" fill="#e6e6e6">' + px(["......XXXXXX", "......X.XXXXX", "......XXXXXXX", "......XXXXXXX", "......XXXX...", "X.....XXXXXX.", "XX...XXXXX...", "XXX.XXXXXXXX.", "XXXXXXXXXXX..", ".XXXXXXXXX...", "..XXXXXXX...."], 0) + '<g class="lgA">' + px(["...XX..XX", "...XX"], 11) + '</g><g class="lgB">' + px(["...XX..XX", "......XX"], 11) + "</g></svg>";
    ;
    MAN = '<svg viewBox="0 0 20 32" width="26" height="42" fill="none" stroke="#ddd" stroke-width="2" stroke-linecap="round"><circle cx="10" cy="5" r="4"/><path d="M10 9v11M10 12l-5 5M10 12l5 4"/><g class="lgA"><path d="M10 20l-5 10M10 20l4 10"/></g><g class="lgB"><path d="M10 20l-1 10M10 20l1 10"/></g></svg>';
    (function sched() {
      setTimeout(() => {
        if (!document.hidden) critter();
        sched();
      }, 12e4 + Math.random() * 18e4);
    })();
    ;
    rid = () => Math.random().toString(36).slice(2, 10);
  }
  Object.defineProperty(globalThis, "PIPS", { configurable: true, get: () => PIPS });
  Object.defineProperty(globalThis, "face", { configurable: true, get: () => face });
  Object.defineProperty(globalThis, "showDice", { configurable: true, get: () => showDice, set: (v) => {
    showDice = v;
  } });
  Object.defineProperty(globalThis, "rollDice", { configurable: true, get: () => rollDice, set: (v) => {
    rollDice = v;
  } });
  Object.defineProperty(globalThis, "px", { configurable: true, get: () => px });
  Object.defineProperty(globalThis, "DINO", { configurable: true, get: () => DINO });
  Object.defineProperty(globalThis, "MAN", { configurable: true, get: () => MAN });
  Object.defineProperty(globalThis, "critter", { configurable: true, get: () => critter, set: (v) => {
    critter = v;
  } });
  Object.defineProperty(globalThis, "rid", { configurable: true, get: () => rid });
  Object.defineProperty(globalThis, "okPh", { configurable: true, get: () => okPh, set: (v) => {
    okPh = v;
  } });
  Object.defineProperty(globalThis, "okUrl", { configurable: true, get: () => okUrl, set: (v) => {
    okUrl = v;
  } });

  // src/app/06-voice.ts
  var MIC_DENIED;
  var MICNOTE;
  async function setLKMicOnce(room, on) {
    if (!room || !room.localParticipant) return;
    if (R.lkMicPromise) return R.lkMicPromise;
    R.lkMicPromise = (async () => {
      const lp = room.localParticipant;
      const pub = lp.getTrackPublication ? lp.getTrackPublication("microphone") : null;
      if (pub && pub.track) {
        if (on) {
          if (pub.track.unmute) await pub.track.unmute();
          else if (pub.unmute) await pub.unmute();
        } else {
          if (pub.track.mute) await pub.track.mute();
          else if (pub.mute) await pub.mute();
        }
      } else if (on) {
        await lp.setMicrophoneEnabled(true, { noiseSuppression: R.ns, echoCancellation: !R.hp, autoGainControl: false });
      }
      R.lkMicEnabled = !!on;
      if (on) {
        if (R.stream) {
          R.stream.getTracks().forEach((t) => t.stop());
          R.stream = null;
        }
      }
    })();
    try {
      return await R.lkMicPromise;
    } finally {
      R.lkMicPromise = null;
    }
  }
  async function micState() {
    try {
      if (navigator.permissions && navigator.permissions.query) {
        return (await navigator.permissions.query({ name: "microphone" })).state;
      }
    } catch (e) {
    }
    return "unknown";
  }
  function micMsg(e) {
    const n = e && e.name || "";
    if (n == "NotAllowedError" || n == "PermissionDeniedError" || n == "SecurityError") return MIC_DENIED;
    if (n == "NotFoundError" || n == "OverconstrainedError") return "میکروفونی روی این دستگاه پیدا نشد";
    if (n == "NotReadableError" || n == "AbortError") return "میکروفون در اختیار برنامه دیگری است";
    return "دسترسی به میکروفون ممکن نشد";
  }
  function micNote() {
    if (MICNOTE) return;
    MICNOTE = 1;
    const e = document.createElement("div");
    e.className = "toast plain";
    e.textContent = "در حال فعال‌سازی میکروفون…";
    document.body.append(e);
    setTimeout(() => e.remove(), 1500);
  }
  async function mic(on) {
    on = on === void 0 ? !R.mic : on;
    if (on && R.blocked) return toast("مدیر شما را ساکت کرده است");
    if (R.micBusy) return;
    R.micBusy = 1;
    const watchdog = setTimeout(() => {
      if (R) {
        R.micBusy = 0;
        R.lkMicPromise = null;
        toast("میکروفون جواب نداد؛ دوباره بزنید");
      }
    }, 1e4);
    if (on && !R.lkMicEnabled) {
      $("#bm").classList.add("on");
      $("#bm").classList.remove("off");
      micNote();
    }
    try {
      if (on && !R.lkMicEnabled && await micState() == "denied") {
        toast(MIC_DENIED);
        return;
      }
      if (!R) return;
      if (R.lk) {
        if (on !== !!R.lkMicEnabled) await setLKMicOnce(R.lk, on);
      } else if (CONFIG.LIVEKIT_URL) {
        R.mic = on;
        me().muted = !on;
        $("#bm").classList.toggle("on", on);
        $("#bm").classList.toggle("off", !on);
        drawMem();
        if (on && (!R.stream || R.stream.getAudioTracks().every((t) => t.readyState === "ended"))) {
          try {
            R.stream = await navigator.mediaDevices.getUserMedia({ audio: { noiseSuppression: R.ns, echoCancellation: !R.hp, autoGainControl: false } });
          } catch (e) {
            if (R) {
              R.mic = false;
              me().muted = true;
              drawMem();
            }
            throw e;
          }
          if (R && R.lkMicEnabled) {
            if (R.stream) {
              R.stream.getTracks().forEach((t) => t.stop());
              R.stream = null;
            }
          }
        }
        return;
      } else if (on) {
        const tracks = R.stream && R.stream.getAudioTracks ? R.stream.getAudioTracks() : [];
        if (!tracks.length || tracks.every((t) => t.readyState === "ended")) R.stream = await navigator.mediaDevices.getUserMedia({ audio: { noiseSuppression: R.ns, echoCancellation: !R.hp, autoGainControl: false } });
        R.stream.getAudioTracks().forEach((t) => t.enabled = true);
      } else if (R.stream) {
        R.stream.getAudioTracks().forEach((t) => t.enabled = false);
      }
      if (on && me().forceMute) return;
      R.mic = on;
      me().muted = !on;
      $("#bm").classList.toggle("on", on);
      $("#bm").classList.toggle("off", !on);
      drawMem();
    } catch (e) {
      toast(micMsg(e));
    } finally {
      clearTimeout(watchdog);
      if (R) {
        R.micBusy = 0;
        const b = $("#bm");
        if (b) {
          b.classList.toggle("on", !!R.mic);
          b.classList.toggle("off", !R.mic);
        }
      }
    }
  }
  function hand() {
    R.hand = !R.hand;
    me().hand = R.hand;
    $("#bh").classList.toggle("on", R.hand);
    $("#bh").style.setProperty("--c", R.hand ? "var(--y)" : "");
    bc({ t: "hand", v: R.hand });
    drawMem();
  }
  function __init12() {
    ;
    MIC_DENIED = "دسترسی میکروفون بسته است؛ از تنظیمات مرورگر یا گوشی (برنامه ← مجوزها ← میکروفون) اجازه دهید و دوباره بزنید";
    ;
    MICNOTE = 0;
  }
  Object.defineProperty(globalThis, "setLKMicOnce", { configurable: true, get: () => setLKMicOnce, set: (v) => {
    setLKMicOnce = v;
  } });
  Object.defineProperty(globalThis, "micState", { configurable: true, get: () => micState, set: (v) => {
    micState = v;
  } });
  Object.defineProperty(globalThis, "MIC_DENIED", { configurable: true, get: () => MIC_DENIED });
  Object.defineProperty(globalThis, "micMsg", { configurable: true, get: () => micMsg, set: (v) => {
    micMsg = v;
  } });
  Object.defineProperty(globalThis, "MICNOTE", { configurable: true, get: () => MICNOTE, set: (v) => {
    MICNOTE = v;
  } });
  Object.defineProperty(globalThis, "micNote", { configurable: true, get: () => micNote, set: (v) => {
    micNote = v;
  } });
  Object.defineProperty(globalThis, "mic", { configurable: true, get: () => mic, set: (v) => {
    mic = v;
  } });
  Object.defineProperty(globalThis, "hand", { configurable: true, get: () => hand, set: (v) => {
    hand = v;
  } });

  // src/app/11-livekit.ts
  var LKP;
  var mdOf;
  function thumb() {
    return new Promise((ok) => {
      const p = S.photo;
      if (!p) return ok("");
      const fb = /^https:/.test(p) && p.length < 500 ? p : "";
      const i = new Image();
      i.crossOrigin = "anonymous";
      i.onload = () => {
        try {
          const c = document.createElement("canvas");
          c.width = c.height = 64;
          c.getContext("2d").drawImage(i, 0, 0, 64, 64);
          ok(c.toDataURL("image/jpeg", 0.6));
        } catch (e) {
          ok(fb);
        }
      };
      i.onerror = () => ok(fb);
      i.src = p;
      setTimeout(() => ok(fb), 6e3);
    });
  }
  function leads() {
    return !!(R && R.cur && (R.cur.by == S.id || !R.M.has(R.cur.by) && isAdm()));
  }
  function quiet() {
    return Date.now() < (R.quiet || 0);
  }
  function sysMsg(p, text) {
    if (!R) return;
    const e = addMsg(p.name || "کاربر", text, p.identity, rid(), null);
    if (e) e.sys = 1;
  }
  function histKey() {
    return "vc_hist:" + (R.id || R.room || R.code || R.name || "");
  }
  function saveHist() {
    if (!R || !R.histOn) return;
    try {
      localStorage.setItem(histKey(), JSON.stringify({ clr: R.clr || 0, m: R.msgs.filter((x) => !x.sys).slice(-100) }));
    } catch (e) {
    }
  }
  function mergeHist(list) {
    const n = Date.now();
    list.forEach((x) => {
      const ts = x.ts || n;
      if (ts <= (R.clr || 0) || x.exp && x.exp <= n || R.msgs.some((y) => y.mid === x.mid)) return;
      R.msgs.push(x);
    });
    R.msgs.sort((a, b) => (a.ts || 0) - (b.ts || 0));
    paintMsgs();
  }
  function loadHist() {
    if (!R || R.histOn) return;
    let h = null;
    try {
      h = JSON.parse(localStorage.getItem(histKey()));
    } catch (e) {
    }
    R.histOn = 1;
    if (h) {
      R.clr = Math.max(R.clr || 0, h.clr || 0);
      mergeHist(h.m || []);
    }
  }
  function wipeHist(at) {
    R.clr = at;
    R.msgs = R.msgs.filter((x) => (x.ts || 0) > at);
    R.reply = null;
    globalThis.saveHist && globalThis.saveHist();
    paintMsgs();
  }
  function askWipe() {
    dlg('<p class="tgx">تاریخچه پیام‌ها پاک شود؟' + (isAdm() ? " (برای همه)" : " (فقط برای شما)") + "</p>", [["پاک کن", "r", () => {
      if (!R) return;
      if (isAdm()) bc({ t: "hclr" });
      wipeHist(Date.now());
      toast("تاریخچه پاک شد");
    }], ["لغو", "g"]]);
  }
  globalThis.askWipe = askWipe;
  globalThis.saveHist = saveHist;
  function sendHist(to) {
    const n = Date.now(), l = R.msgs.filter((x) => !x.sys && (!x.exp || x.exp > n)).slice(-30);
    for (let i = 0; i < l.length; i += 5) bc({ t: "hist", m: l.slice(i, i + 5).map((x) => ({ n: x.n, v: x.v, id: x.id, i: x.mid, r: x.rp, age: n - (x.ts || n), left: x.exp ? x.exp - n : 0 })) }, to);
  }
  function sendState(to, ps) {
    if (!R || !R.lk) return;
    if (R.cur && R.yt) bc({ t: "media", id: R.cur.id, k: R.cur.k, u: R.cur.u || "", by: R.cur.by, t0: posNow(), pl: plNow(), ps: ps ? 1 : 0 }, to);
    bc({ t: "pq", q: R.pq }, to);
    bc({ t: "life", v: R.life }, to);
    bc({ t: "mem", v: R.mem }, to);
    RY2.eqSnap(to);
    bc({ t: "chatoff", v: R.chatOff }, to);
    if (R.q) bc({ t: "q", q: R.q }, to);
  }
  function needSched() {
    loadHist();
    [800, 2500, 6000].forEach((ms) => setTimeout(() => {
      if (R && R.lk) bc({ t: "needh" });
    }, ms));
    [800, 2500, 6000].forEach((ms) => setTimeout(() => {
      if (R && R.lk && !(R.cur && R.yt)) bc({ t: "need" });
    }, ms));
  }
  function bc(m, to) {
    if (!to && R && !R.pl && (m.t == "msync" || m.t == "media" && m.ps)) return;
    if (R && R.lk) R.lk.localParticipant.publishData(new TextEncoder().encode(JSON.stringify(m)), to ? { reliable: true, destinationIdentities: [to] } : { reliable: true });
  }
  function loadLK() {
    return LKP || (LKP = new Promise((ok, no) => {
      if (window.LivekitClient) return ok();
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/livekit-client@2.5.0/dist/livekit-client.umd.min.js";
      s.onload = ok;
      s.onerror = () => {
        s.remove();
        const b = document.createElement("script");
        b.src = "https://unpkg.com/livekit-client@2.5.0/dist/livekit-client.umd.min.js";
        b.onload = ok;
        b.onerror = () => {
          b.remove();
          LKP = null;
          no(new Error("LiveKit"));
        };
        document.head.append(b);
      };
      document.head.append(s);
    }));
  }
  async function connectLK() {
    try {
      if (R.lk) {
        try {
          R.lk.disconnect();
        } catch (e) {
        }
        R.lk = null;
      }
      R.lkMicEnabled = false;
      if (R.host && R.special === undefined) R.special = await new Promise((ok) => dlg('<p class="tgx">نوع اتصال اتاق</p>', [["اتصال عادی (رایگان)", "g", () => ok(false)], ["👑 اتصال ویژه (اشتراکی)", "r", () => ok(true)]]));
    let authToken = "";
    try {
      authToken = (await sharedAuthClient?.auth.getSession())?.data.session?.access_token || "";
    } catch (e) {
    }
    if (!R) return;
    const tokenArgs = { room: R.id, name: S.name, identity: S.id, host: !!R.host, special: !!R.special, authToken };
    const tP = RY2.api("token", tokenArgs);
      tP.catch(() => {
      });
      await loadLK();
      const L = window.LivekitClient;
      let t;
      try {
        t = await tP;
      } catch (e) {
        RY2.fail(e);
        return;
      }
      if (!R) return;
      if (!t.token) throw new Error("توکن خالی");
      R.role = t.role || "member";
      {
        const m0 = me();
        if (m0) m0.role = R.role;
      }
      R.hosting = !!t.hosting;
      if (t.provider !== "agora") RY2.beatStart();
      drawMem();
      const room = t.provider === "agora" ? RoyalVoice.agoraRoom({ first: t, fetchToken: () => RY2.api("token", tokenArgs), events: L.RoomEvent, name: S.name, cfg: { url: CONFIG.SB_URL, key: CONFIG.SB_KEY } }) : new L.Room({ publishDefaults: { audioPreset: { maxBitrate: 24e3 }, dtx: true, red: true }, reconnectPolicy: { nextRetryDelayInMs: (c) => c.retryCount > 60 ? null : Math.min(500 + c.retryCount * 700, 5e3) }, disconnectOnPageLeave: false, adaptiveStream: true, dynacast: true, videoCaptureDefaults: { resolution: L.VideoPresets.h540.resolution }, audioCaptureDefaults: { noiseSuppression: true, echoCancellation: true } });
      const add = (p) => {
        const o = R.M.get(p.identity) || {};
        R.M.set(p.identity, { ...o, id: p.identity, name: p.name || o.name || p.identity, photo: o.photo || "", role: mdOf(p).role || o.role || "member", hand: o.hand || false, muted: !p.isMicrophoneEnabled, q: p.connectionQuality || o.q || "unknown" });
        wantProf(p.identity);
        drawMem();
      };
      room.on(L.RoomEvent.ParticipantConnected, (p) => {
        add(p);
      sysMsg(p, "وارد اتاق شد");
      sendHist(p.identity);
        bc({ t: "prof", p: R.thumb }, p.identity);
        [0, 2500].forEach((ms) => setTimeout(() => {
        if (R && R.lk && R.M.has(p.identity) && (isAdm() || leads() || R.cur && R.cur.by == p.identity)) sendState(p.identity, 1);
      }, ms));
      });
      room.on(L.RoomEvent.ParticipantDisconnected, (p) => {
      sysMsg(p, "از اتاق خارج شد");
        R.M.delete(p.identity);
        untile(p.identity);
        drawMem();
      });
      room.on(L.RoomEvent.ActiveSpeakersChanged, (sp) => {
        const b = $("#bm");
        if (b) b.classList.toggle("talk", sp.some((s) => s.identity == S.id));
        noteLoop(sp.some((s) => s.identity == S.id));
        R.spk = new Set(sp.map((s) => s.identity));
        document.querySelectorAll(".chip").forEach((c) => c.classList.toggle("sp", R.spk.has(c.dataset.id)));
      });
      room.on(L.RoomEvent.TrackSubscribed, (tr, pub, p) => {
        if (tr.kind == "audio") {
          const a = tr.attach();
          a.style.display = "none";
          document.body.append(a);
          try {
            VOLX.reg(p.identity, tr, a);
          } catch (e) {
          }
        } else tile(p.identity, p.name || p.identity, tr);
      });
      room.on(L.RoomEvent.TrackUnsubscribed, (tr, pub, p) => {
        tr.detach();
        if (tr.kind == "audio") {
          try {
            VOLX.unreg(p.identity);
          } catch (e) {
          }
        }
        if (tr.kind == "video") untile(p.identity);
      });
      room.on(L.RoomEvent.LocalTrackPublished, (pub) => {
        if (pub.kind == "video" && pub.track) tile(S.id, S.name, pub.track);
      });
      room.on(L.RoomEvent.LocalTrackUnpublished, (pub) => {
        if (pub.kind == "video") untile(S.id);
      });
      room.on(L.RoomEvent.TrackMuted, (pub, p) => {
        if (pub.kind == "video") untile(p.identity);
        const m = pub.kind == "audio" && R.M.get(p.identity);
        if (m) {
          m.muted = true;
          drawMem();
        }
      });
      room.on(L.RoomEvent.TrackUnmuted, (pub, p) => {
        if (pub.kind == "video" && pub.track) tile(p.identity, p.name || p.identity, pub.track);
        const m = pub.kind == "audio" && R.M.get(p.identity);
        if (m) {
          m.muted = false;
          drawMem();
        }
      });
      room.on(L.RoomEvent.ConnectionQualityChanged, (q, p) => {
        const m = R && R.M.get(p.identity);
        if (m) {
          m.q = q;
          drawMem();
        }
      });
      room.on(L.RoomEvent.Reconnecting, () => {
        const m = R && me();
        if (m) {
          m.q = "lost";
          drawMem();
        }
      });
      room.on(L.RoomEvent.Reconnected, () => {
        const m = R && me();
        if (m) {
          m.q = room.localParticipant.connectionQuality || "unknown";
          drawMem();
        }
      });
      room.on(L.RoomEvent.Disconnected, () => {
        const m = R && me();
        if (m) {
          m.q = "lost";
          drawMem();
        }
      });
      room.on(L.RoomEvent.DataReceived, (b, p) => {
        let d;
        try {
          d = JSON.parse(new TextDecoder().decode(b));
        } catch (e) {
          return;
        }
        if (d && d.t == "media" && d.ps && R) R.lastPs = Date.now();
        if (!p) return;
        if (!R.M.has(p.identity)) add(p);
        const from = R.M.get(p.identity), A = ["owner", "admin"], adm = A.includes(mdOf(p).role) || from && A.includes(from.role), ok = adm || R.mem;
        if (d.t == "needh") {
        sendHist(p.identity);
        return;
      }
      if (d.t == "hclr") {
        const r = mdOf(p).role;
        if (r == "owner" || r == "admin" || R.M.get(p.identity)?.role == "admin") wipeHist(Date.now());
        return;
      }
      if (d.t == "hist") {
        const n = Date.now();
        mergeHist((Array.isArray(d.m) ? d.m.slice(0, 5) : []).map((x) => ({ n: String(x.n || "").slice(0, 30), v: String(x.v || "").slice(0, 500), id: String(x.id || ""), mid: String(x.i || "").slice(0, 24), rp: x.r || null, life: x.left > 0 ? R.life : 0, ts: n - (+x.age || 0), exp: x.left > 0 ? n + x.left : 0 })));
        return;
      }
      if (d.t == "chat") {
          if (typeof d.v == "string" && p.identity !== S.id) {
            const r = d.r && typeof d.r == "object" && typeof d.r.v == "string" ? { n: String(d.r.n || "").slice(0, 30), v: d.r.v.slice(0, 80) } : null;
            addMsg(String(d.n || p.name || "").slice(0, 30), d.v, p.identity, typeof d.i == "string" && /^[\w-]{1,24}$/.test(d.i) ? d.i : "", r);
          }
        } else if (d.t == "hand" && from) {
          from.hand = d.v;
          drawMem();
        } else if (d.t == "prof" && from) {
          if (okPh(d.p)) from.photo = d.p;
          drawMem();
        } else if (d.t == "need" && p.identity !== S.id && (isAdm() || R.cur && R.cur.by == S.id)) sendState(p.identity);
        else if ((ok || d.ps && !R.cur && Date.now() - (R.joinAt || 0) < 9e4) && d.t == "media") {
          const yid = typeof d.id == "string" && /^[\w-]{11}$/.test(d.id) ? d.id : "", uu = okUrl(d.u) ? d.u : "", kk = d.k == "f" ? "f" : "m";
          if ((yid || uu) && !(kk == "f" && R.cam)) {
            const same = R.cur && R.yt && (R.cur.id || "") == (uu ? "" : yid) && (R.cur.u || "") == uu && R.cur.k == kk;
            if (same) {
              try {
                const t0 = +d.t0 || 0;
                if (R.yt.getCurrentTime && Math.abs(R.yt.getCurrentTime() - t0) > 2 && R.cur.by != S.id) {
                  rem();
                  R.yt.seekTo(t0, true);
                }
              } catch (e) {
              }
              if (!d.ps) RY2.snap(d);
            } else if (!d.ps || !R.cur) {
              rem();
            R.quiet = Date.now() + 8e3;
              play(uu ? "" : yid, kk, +d.t0 || 0, uu, typeof d.by == "string" ? d.by.slice(0, 64) : p.identity);
              RY2.snap(d);
            }
          }
        } else if (ok && d.t == "pq") {
          R.pq = cleanQ(d.q);
          paintQ();
        } else if (adm && d.t == "life" && LIFES.some((x) => x[0] === d.v)) {
          R.life = d.v;
        } else if (ok && d.t == "msync") RY2.syncRecv(d);
        else if (adm && d.t == "eq") RY2.eqRecv(d);
        else if (ok && d.t == "stop") stopMedia();
        else if (ok && d.t == "ctl") ctl(d);
        else if (adm && d.t == "chatoff") R.chatOff = d.v;
        else if (adm && d.t == "q" && qOk(p)) {
          R.q = d.q;
          qRender();
        } else if (adm && d.t == "qend" && qOk(p)) {
          R.q = null;
          qRender();
        } else if (d.t == "qa" && R.q && R.q.allow == p.identity) {
          R.q.allow = null;
          qRender();
        } else if (d.t == "dice" && R.q && R.q.mode == "dice" && Number.isInteger(d.v) && d.v >= 1 && d.v <= 6 && (R.q.allow == p.identity || p.identity == R.q.by || from && from.role == "owner")) showDice(d.n || p.name, d.v);
        else if (adm && d.t == "mem") {
          R.mem = d.v;
          drawMem();
        } else if (adm && (d.t == "muteall" && !isAdm() || d.t == "mute" && d.id == S.id)) {
          R.blocked = true;
          if (R.mic) mic(false);
          toast("مدیر شما را ساکت کرد");
        } else if (adm && (d.t == "unmuteall" || d.t == "unmute" && d.id == S.id)) {
          if (R.blocked) {
            R.blocked = false;
            toast("اجازه صحبت دارید");
          }
        } else if (mdOf(p).role == "owner" && d.t == "unadmin") {
          const m = R.M.get(d.id);
          if (m) {
            m.role = "member";
            drawMem();
          }
        } else if (mdOf(p).role == "owner" && d.t == "admin") {
          const m = R.M.get(d.id);
          if (m) {
            m.role = "admin";
            drawMem();
          }
        } else if (adm && d.t == "end") exit();
      });
      const netOpts = { maxRetries: 6, peerConnectionTimeout: 45e3, websocketTimeout: 3e4 };
      room.on(L.RoomEvent.Disconnected, async (why) => {
        if ([1, 2, 4, 5].includes(why) || !R || R.lk !== room || R.rejoin) return;
        const r0 = R;
        r0.rejoin = 1;
        toast("اینترنت قطع شد؛ در حال وصل شدن دوباره…");
        for (let i = 0; i < 30 && R === r0; i++) {
          await new Promise((ok) => setTimeout(ok, 4e3));
          try {
            await room.connect(CONFIG.LIVEKIT_URL, t.token, netOpts);
            if (R !== r0) return room.disconnect();
            r0.lkMicEnabled = false;
            if (r0.mic) await setLKMicOnce(room, true);
            needSched();
            toast("دوباره وصل شد");
            break;
          } catch (e) {
          }
        }
        r0.rejoin = 0;
      });
      await room.connect(CONFIG.LIVEKIT_URL, t.token, netOpts);
      R.lk = room;
      R.joinAt = Date.now();
      {
        const r0 = R;
        thumb().then((p) => {
          if (R === r0) {
            R.thumb = p;
            bc({ t: "prof", p });
          }
        });
      }
      needSched();
      room.startAudio().catch(() => {
      });
      if (R.mic && !R.lkMicEnabled) {
        setLKMicOnce(room, true).catch((e) => {
          if (R) {
            R.mic = false;
            const m0 = me();
            if (m0) m0.muted = true;
            const b = $("#bm");
            if (b) {
              b.classList.remove("on");
              b.classList.add("off");
            }
            drawMem();
            toast(micMsg(e));
          }
        });
      }
      room.remoteParticipants.forEach(add);
      {
        const mm = me();
        if (mm) mm.q = room.localParticipant.connectionQuality || "unknown";
        drawMem();
      }
    } catch (e) {
      toast("اتصال LiveKit برقرار نشد: " + (e.message || ""));
    }
  }
  function __init13() {
    setInterval(() => {
      if (!R || !R.lk || !R.cur || !R.yt) return;
      if (!leads() || quiet()) return;
      try {
        bc({ t: "media", id: R.cur.id, k: R.cur.k, u: R.cur.u || "", by: R.cur.by, t0: posNow(), pl: plNow(), ps: 1 });
      } catch (e) {
      }
    }, 2e3);
    ;
    LKP = null;
    ;
    mdOf = (p) => {
      try {
        return JSON.parse(p.metadata || "{}");
      } catch (e) {
        return {};
      }
    };
  }
  Object.defineProperty(globalThis, "thumb", { configurable: true, get: () => thumb, set: (v) => {
    thumb = v;
  } });
  Object.defineProperty(globalThis, "sendState", { configurable: true, get: () => sendState, set: (v) => {
    sendState = v;
  } });
  Object.defineProperty(globalThis, "needSched", { configurable: true, get: () => needSched, set: (v) => {
    needSched = v;
  } });
  Object.defineProperty(globalThis, "bc", { configurable: true, get: () => bc, set: (v) => {
    bc = v;
  } });
  Object.defineProperty(globalThis, "LKP", { configurable: true, get: () => LKP, set: (v) => {
    LKP = v;
  } });
  Object.defineProperty(globalThis, "loadLK", { configurable: true, get: () => loadLK, set: (v) => {
    loadLK = v;
  } });
  Object.defineProperty(globalThis, "mdOf", { configurable: true, get: () => mdOf });
  Object.defineProperty(globalThis, "connectLK", { configurable: true, get: () => connectLK, set: (v) => {
    connectLK = v;
  } });

  // src/app/15-chat-tools.ts
  var canRep;
  var LTP;
  var LIFES;
  var LKI;
  var YTH;
  var LKT;
  var LKR;
  function purge() {
    if (!R) return;
    const n = Date.now(), l = R.msgs.length;
    R.msgs = R.msgs.filter((x) => !x.exp || x.exp > n);
    if (R.msgs.length != l) paintMsgs();
  }
  function paintRP() {
    const e = $("#rp");
    if (!e) return;
    const on = !!(R.reply && !$("#cb").hidden);
    e.hidden = !on;
    e.innerHTML = on ? `<div class="rt"><b>پاسخ به ${esc(R.reply.n)}</b><span>${esc(R.reply.v)}</span></div><button onclick="R.reply=null;paintRP();$('#ci').focus()" aria-label="لغو پاسخ">✕</button>` : "";
    const m = $("#msgs");
    if (m) m.classList.toggle("rr", on);
  }
  function startReply(id) {
    if (!R) return;
    const x = R.msgs.find((q) => q.mid == id);
    if (!x || !canRep(x)) return;
    if (R.chatOff && !isAdm()) return toast("چت غیرفعال است");
    R.reply = { n: x.n, v: x.v.slice(0, 80) };
    if ($("#cb").hidden) chat(1);
    else {
      paintRP();
      $("#ci").focus();
    }
  }
  function lifeNote() {
    const v = R.life, nm = (LIFES.find((x) => x[0] == v) || [0, ""])[1];
    return (v === 0 ? "پیام‌ها پاک نمی‌شوند." : `پیام‌ها پس از ${nm} از صفحه پاک می‌شوند.`) + (canRep({ life: v }) ? " با دوبار لمس روی هر پیام می‌توانید به آن پاسخ بدهید." : " پاسخ دادن به پیام‌ها فقط در حالت‌های بالاتر از ۱۵ ثانیه فعال است.");
  }
  function chatSet() {
    const old = $("#cs");
    if (old) old.remove();
    const adm = isAdm(), d = document.createElement("div");
    d.id = "cs";
    d.className = "cmask";
    d.onclick = (e) => {
      if (e.target == d) closeCS();
    };
    d.innerHTML = `<div class="csh"><div class="hd"><b>تنظیمات چت</b><button class="csx" onclick="closeCS()" aria-label="بستن">✕</button></div>
 <label>ماندگاری پیام‌ها</label>
 <select id="lf" ${adm ? "" : "disabled"} onchange="setLife(+this.value)">${LIFES.map(([v, l]) => `<option value="${v}" ${R.life === v ? "selected" : ""}>${l}${v == 7e3 ? " (پیش‌فرض)" : ""}</option>`).join("")}</select>
 <div class="sub csn" id="lfn">${lifeNote()}</div>
<button class="btn r" style="margin-top:12px;width:100%" onclick="closeCS();askWipe()">پاک کردن تاریخچه پیام‌ها</button>
 ${adm ? `<div class="li" style="margin-top:12px"><span>چت فعال باشد</span><div class="tg ${R.chatOff ? "" : "on"}" onclick="setChat();this.classList.toggle('on')"></div></div>` : `<div class="sub csn">فقط مدیران می‌توانند این تنظیمات را تغییر دهند.</div>`}</div>`;
    $("#room").append(d);
  }
  function closeCS() {
    const e = $("#cs");
    e && e.remove();
  }
  function setLife(v) {
    if (!R || !isAdm() || !LIFES.some((x) => x[0] === v)) return;
    R.life = v;
    bc({ t: "life", v });
    const n = $("#lfn");
    if (n) n.textContent = lifeNote();
  }
  function cleanQ(a) {
    return (Array.isArray(a) ? a : []).slice(0, 3).map((x) => x && typeof x == "object" ? { id: typeof x.id == "string" && /^[\w-]{11}$/.test(x.id) ? x.id : "", u: okUrl(x.u) ? x.u : "", k: x.k == "f" ? "f" : "m", title: String(x.title || "").slice(0, 80) } : null).filter((x) => x && (x.id || x.u));
  }
  function paintQ() {
    const e = $("#pq");
    if (!e || !R) return;
    const c = canCtl();
    e.innerHTML = R.pq.length ? `<div class="pqh">در صف پخش</div>` + R.pq.map((x, i) => `<div class="pqi"><span class="pqn">${(i + 1).toLocaleString(LOC())}</span><span class="pqt">${esc(x.title || "رسانه")}</span>${c ? `<button onclick="rmQ(${i})" aria-label="حذف">✕</button>` : ""}</div>`).join("") : "";
  }
  function rmQ(i) {
    if (!R || !canCtl()) return;
    R.pq.splice(i, 1);
    bc({ t: "pq", q: R.pq });
    paintQ();
  }
  function nextQ() {
    const n = R.pq.shift();
    if (!n) return;
    bc({ t: "pq", q: R.pq });
    paintQ();
    play(n.id, n.k, 0, n.u, S.id);
    bc({ t: "media", id: n.id, k: n.k, u: n.u, by: S.id });
  }
  function closeMedia() {
    if (!R || !canCtl()) return;
    if (R.pq.length) nextQ();
    else stopMedia(1);
  }
  function fname(U) {
    try {
      return decodeURIComponent(U.pathname.split("/").pop() || "").slice(0, 80);
    } catch (e) {
      return (U.pathname.split("/").pop() || "").slice(0, 80);
    }
  }
  async function ytCheck(id) {
    const sg = (ms) => {
      const c = new AbortController();
      setTimeout(() => c.abort(), ms);
      return c.signal;
    };
    try {
      const r = await fetch("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent("https://www.youtube.com/watch?v=" + id), { signal: sg(8e3) });
      if (r.ok) {
        const d = await r.json();
        return { ok: 1, title: d.title || "ویدیوی یوتیوب" };
      }
      if (r.status == 401 || r.status == 403) return { ok: 0, msg: "صاحب این ویدیو اجازه پخش در برنامه‌های دیگر را نداده است" };
      if (r.status == 404) return { ok: 0, msg: "این ویدیو پیدا نشد یا خصوصی است" };
    } catch (e) {
    }
    if (CONFIG.YT_KEY) {
      try {
        const d = await (await fetch(`https://www.googleapis.com/youtube/v3/videos?part=status,snippet&id=${id}&key=${CONFIG.YT_KEY}`, { signal: sg(8e3) })).json();
        const it = d.items && d.items[0];
        if (!it) return { ok: 0, msg: "این ویدیو پیدا نشد یا خصوصی است" };
        if (it.status && it.status.embeddable === false) return { ok: 0, msg: "صاحب این ویدیو اجازه پخش در برنامه‌های دیگر را نداده است" };
        if (it.snippet && it.snippet.liveBroadcastContent == "live") return { ok: 0, msg: "پخش زنده پشتیبانی نمی‌شود" };
        return { ok: 1, title: (it.snippet || {}).title || "ویدیوی یوتیوب" };
      } catch (e) {
      }
    }
    return { ok: 0, msg: "بررسی لینک ممکن نشد؛ اینترنت را بررسی کنید" };
  }
  function mediaProbe(u) {
    return new Promise((res) => {
      const v = document.createElement("video");
      v.preload = "metadata";
      v.muted = true;
      v.setAttribute("playsinline", "");
      let done = 0;
      const fin = (r) => {
        if (done) return;
        done = 1;
        clearTimeout(t);
        v.onloadedmetadata = v.onerror = null;
        v.removeAttribute("src");
        try {
          v.load();
        } catch (e) {
        }
        res(r);
      };
      const t = setTimeout(() => fin({ ok: 0, msg: "از این لینک پاسخی نیامد؛ قابل پخش نیست" }), 12e3);
      v.onloadedmetadata = () => {
        if (!isFinite(v.duration)) return fin({ ok: 0, msg: "پخش زنده پشتیبانی نمی‌شود" });
        fin({ ok: 1, k: v.videoWidth > 0 ? "f" : "m" });
      };
      v.onerror = () => fin({ ok: 0, msg: "این لینک فایل صوتی یا تصویری قابل پخش نیست" });
      v.src = u;
    });
  }
  async function probeLink(s) {
    let U;
    try {
      U = new URL(s);
    } catch (e) {
      return { ok: 0, msg: "این یک لینک معتبر نیست" };
    }
    if (U.protocol != "https:") return { ok: 0, msg: "فقط لینک https پشتیبانی می‌شود" };
    const h = U.hostname.toLowerCase();
    if (h == "localhost" || /^[\d.]+$/.test(h) || h.includes(":") || !h.includes(".")) return { ok: 0, msg: "این یک لینک معتبر نیست" };
    if (YTH.includes(h)) {
      const id = h == "youtu.be" ? U.pathname.slice(1, 12) : U.searchParams.get("v") || (U.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})/) || [])[1] || "";
      if (!/^[\w-]{11}$/.test(id)) return { ok: 0, msg: "لینک ویدیوی یوتیوب کامل نیست" };
      const r2 = await ytCheck(id);
      if (!r2.ok) return r2;
      return { ok: 1, id, k: R && R.kind || "f", title: r2.title };
    }
    if (U.href.length > 500) return { ok: 0, msg: "لینک خیلی طولانی است" };
    const r = await mediaProbe(U.href);
    if (!r.ok) return r;
    return { ok: 1, u: U.href, k: r.k, title: fname(U) || h };
  }
  function closeLK() {
    LKT++;
    LKR = null;
    const m = document.getElementById("lkm");
    m && m.remove();
  }
  function linkDlg() {
    if (!R) return;
    if (!canCtl()) return toast("افزودن لینک برای شما فعال نیست");
    if (document.getElementById("lkm")) return;
    const m = document.createElement("div");
    m.className = "mask";
    m.id = "lkm";
    m.innerHTML = `<div class="dlg lkd"><button class="lkx" aria-label="بستن">✕</button><p class="lkt">پخش از لینک</p><input id="lki" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="لینک یوتیوب یا لینک مستقیم https رسانه را بچسبانید"><div id="lks"></div><div class="sub lkh">فقط لینک یوتیوب و لینک مستقیم https فایل صوتی یا تصویری؛ پخش زنده پشتیبانی نمی‌شود.</div></div>`;
    document.body.append(m);
    m.querySelector(".lkx").onclick = closeLK;
    m.onclick = (e) => {
      if (e.target == m) closeLK();
    };
    const inp = m.querySelector("#lki");
    let tm = 0;
    const run = () => {
      clearTimeout(tm);
      const u = inp.value.trim(), my = ++LKT;
      LKR = null;
      const s = $("#lks");
      if (!s) return;
      if (!u) {
        s.innerHTML = "";
        return;
      }
      s.innerHTML = '<div class="lkw"><i class="spn"></i><span>در حال بررسی لینک…</span></div>';
      probeLink(u).then((r) => {
        if (my != LKT || !document.getElementById("lkm")) return;
        lkShow(r);
      });
    };
    inp.oninput = (e) => {
      clearTimeout(tm);
      if (e.inputType == "insertFromPaste") run();
      else tm = setTimeout(run, 600);
    };
    inp.onkeydown = (e) => {
      if (e.key == "Enter") run();
    };
    inp.focus();
  }
  function lkShow(r) {
    const s = $("#lks");
    if (!s) return;
    if (!r.ok) {
      s.innerHTML = `<div class="lkres bad">${esc(r.msg)}</div>`;
      return;
    }
    LKR = r;
    s.innerHTML = `<div class="lkres"><div class="lkn">${esc(r.title || "قابل پخش است")}</div><div class="row"><button class="btn g" id="lkc">لغو</button><button class="btn" id="lkp">${R && R.cur ? "افزودن به صف" : "پخش"}</button></div></div>`;
    $("#lkc").onclick = () => {
      LKR = null;
      LKT++;
      const i = $("#lki");
      i.value = "";
      s.innerHTML = "";
      i.focus();
    };
    $("#lkp").onclick = () => {
      if (!R || !LKR) return closeLK();
      const it = { id: LKR.id || "", u: LKR.u || "", k: LKR.k, title: String(LKR.title || "").slice(0, 80) };
      if (R.cur) {
        if (R.pq.length >= 3) return toast("صف پر است؛ حداکثر ۳ مورد");
        R.pq.push(it);
        bc({ t: "pq", q: R.pq });
        paintQ();
        closeLK();
        toast("به صف پخش اضافه شد");
        return;
      }
      if (it.k == "f" && R.cam) return toast("ابتدا دوربین را ببندید");
      closeLK();
      play(it.id, it.k, 0, it.u, S.id);
      bc({ t: "media", id: it.id, k: it.k, u: it.u, by: S.id });
    };
  }
  function __init14() {
    ;
    canRep = (x) => x.life === 0 || x.life > 15e3;
    ;
    LTP = { m: "", t: 0 };
    document.addEventListener("click", (e) => {
      const m = e.target.closest && e.target.closest("#msgs .msg");
      if (!m || !R) return;
      const id = m.dataset.m, n = Date.now();
      if (LTP.m == id && n - LTP.t < 350) {
        LTP = { m: "", t: 0 };
        startReply(id);
      } else LTP = { m: id, t: n };
    });
    ;
    LIFES = [[7e3, "۷ ثانیه"], [15e3, "۱۵ ثانیه"], [18e4, "۳ دقیقه"], [3e5, "۵ دقیقه"], [6e5, "۱۰ دقیقه"], [0, "هیچ‌وقت پاک نشود"]];
    ;
    LKI = '<svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>';
    ;
    YTH = ["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com", "youtu.be", "www.youtube-nocookie.com"];
    ;
    LKT = 0;
    ;
    LKR = null;
  }
  Object.defineProperty(globalThis, "canRep", { configurable: true, get: () => canRep });
  Object.defineProperty(globalThis, "purge", { configurable: true, get: () => purge, set: (v) => {
    purge = v;
  } });
  Object.defineProperty(globalThis, "paintRP", { configurable: true, get: () => paintRP, set: (v) => {
    paintRP = v;
  } });
  Object.defineProperty(globalThis, "startReply", { configurable: true, get: () => startReply, set: (v) => {
    startReply = v;
  } });
  Object.defineProperty(globalThis, "LTP", { configurable: true, get: () => LTP, set: (v) => {
    LTP = v;
  } });
  Object.defineProperty(globalThis, "LIFES", { configurable: true, get: () => LIFES });
  Object.defineProperty(globalThis, "lifeNote", { configurable: true, get: () => lifeNote, set: (v) => {
    lifeNote = v;
  } });
  Object.defineProperty(globalThis, "chatSet", { configurable: true, get: () => chatSet, set: (v) => {
    chatSet = v;
  } });
  Object.defineProperty(globalThis, "closeCS", { configurable: true, get: () => closeCS, set: (v) => {
    closeCS = v;
  } });
  Object.defineProperty(globalThis, "setLife", { configurable: true, get: () => setLife, set: (v) => {
    setLife = v;
  } });
  Object.defineProperty(globalThis, "cleanQ", { configurable: true, get: () => cleanQ, set: (v) => {
    cleanQ = v;
  } });
  Object.defineProperty(globalThis, "paintQ", { configurable: true, get: () => paintQ, set: (v) => {
    paintQ = v;
  } });
  Object.defineProperty(globalThis, "rmQ", { configurable: true, get: () => rmQ, set: (v) => {
    rmQ = v;
  } });
  Object.defineProperty(globalThis, "nextQ", { configurable: true, get: () => nextQ, set: (v) => {
    nextQ = v;
  } });
  Object.defineProperty(globalThis, "closeMedia", { configurable: true, get: () => closeMedia, set: (v) => {
    closeMedia = v;
  } });
  Object.defineProperty(globalThis, "LKI", { configurable: true, get: () => LKI });
  Object.defineProperty(globalThis, "YTH", { configurable: true, get: () => YTH });
  Object.defineProperty(globalThis, "fname", { configurable: true, get: () => fname, set: (v) => {
    fname = v;
  } });
  Object.defineProperty(globalThis, "ytCheck", { configurable: true, get: () => ytCheck, set: (v) => {
    ytCheck = v;
  } });
  Object.defineProperty(globalThis, "mediaProbe", { configurable: true, get: () => mediaProbe, set: (v) => {
    mediaProbe = v;
  } });
  Object.defineProperty(globalThis, "probeLink", { configurable: true, get: () => probeLink, set: (v) => {
    probeLink = v;
  } });
  Object.defineProperty(globalThis, "LKT", { configurable: true, get: () => LKT, set: (v) => {
    LKT = v;
  } });
  Object.defineProperty(globalThis, "LKR", { configurable: true, get: () => LKR, set: (v) => {
    LKR = v;
  } });
  Object.defineProperty(globalThis, "closeLK", { configurable: true, get: () => closeLK, set: (v) => {
    closeLK = v;
  } });
  Object.defineProperty(globalThis, "linkDlg", { configurable: true, get: () => linkDlg, set: (v) => {
    linkDlg = v;
  } });
  Object.defineProperty(globalThis, "lkShow", { configurable: true, get: () => lkShow, set: (v) => {
    lkShow = v;
  } });

  // src/app/07-chat.ts
  function chat(open) {
    if (R.chatOff && !isAdm()) return toast("چت غیرفعال است");
    ["bx", "bm", "bh", "bc", "bs", "bk", "bd"].forEach((i) => $("#" + i).classList.toggle("hide", !!open));
    if (!open) R.reply = null;
    R.kbDown = 0;
    $("#room").classList.toggle("typing", !!open);
    $("#cb").hidden = !open;
    cbi();
    paintMsgs();
    paintRP();
    if (open) $("#ci").focus();
  }
  function cbi() {
    const input = $("#ci"), b = $("#cbtn");
    if (!input || !b) return;
    const has = !!input.value.trim();
    b.classList.toggle("dn", !has);
    b.innerHTML = has ? I.send : I.chatClose;
    b.setAttribute("aria-label", has ? "ارسال پیام" : "بستن چت");
  }
  function cbtn() {
    const input = $("#ci");
    if (!input) return;
    if (!input.value.trim()) {
      input.value = "";
      cbi();
      chat(0);
      return;
    }
    sendMsg();
  }
  async function sendMsg() {
    if (!R) return;
    const roomState = R, input = $("#ci"), v = input && input.value.trim();
    if (!v) return;
    if (roomState.msgSending) return;
    if (roomState.chatOff && !isAdm()) return toast("چت غیرفعال است");
    if (!roomState.lk || !roomState.lk.localParticipant || typeof roomState.lk.localParticipant.publishData !== "function") return toast("اتصال LiveKit هنوز آماده نیست؛ پیام را دوباره بفرستید");
    const replyAtSend = roomState.reply, rp = replyAtSend ? { n: replyAtSend.n, v: replyAtSend.v } : null, mid = roomState.retry && roomState.retry.v === v ? roomState.retry.mid : rid();
    roomState.msgSending = true;
    const b = $("#cbtn");
    if (b) b.disabled = true;
    // فوراً نوار را خالی کن؛ عوض کردن فیلد، متن نیمه‌کاره‌ی کیبورد اندروید را هم پاک می‌کند
    const focused = document.activeElement === input, fresh = input.cloneNode(false);
    fresh.value = "";
    input.replaceWith(fresh);
    if (focused) fresh.focus();
    cbi();
    try {
      const payload = { t: "chat", n: S.name, v, i: mid, r: rp };
      await new Promise((ok, no) => {
        const tm = setTimeout(() => no(new Error("timeout")), 8e3);
        roomState.lk.localParticipant.publishData(new TextEncoder().encode(JSON.stringify(payload)), { reliable: true }).then((x) => {
          clearTimeout(tm);
          ok(x);
        }, (e) => {
          clearTimeout(tm);
          no(e);
        });
      });
      if (R !== roomState) return;
      roomState.retry = null;
      addMsg(S.name, v, S.id, mid, rp);
      if (roomState.reply === replyAtSend) roomState.reply = null;
      cbi();
      paintRP();
    } catch (e) {
      roomState.retry = { v, mid };
      const box = $("#ci");
      if (R === roomState && box && !box.value) box.value = v;
      if (R === roomState) toast("ارسال پیام انجام نشد؛ متن باقی ماند تا دوباره تلاش کنید");
    } finally {
      if (R === roomState) {
        roomState.msgSending = false;
        const bt = $("#cbtn");
        if (bt) bt.disabled = false;
        cbi();
      }
    }
  }
  function addMsg(n, v, id, mid, rp) {
    const messageId = String(mid || rid()).slice(0, 24);
    const existing = R.msgs.find((x) => x.mid === messageId);
    if (existing) return existing;
    const life = R.life, e = { n: String(n || "").slice(0, 30), v: String(v).slice(0, 500), id, mid: messageId, ts: Date.now(), life, exp: life ? Date.now() + life : 0, rp: rp || null };
    R.msgs.push(e);
    while (R.msgs.length > 300) R.msgs.shift();
    paintMsgs();
    return e;
  }
  function paintMsgs() {
    globalThis.saveHist && globalThis.saveHist();
    const m = $("#msgs");
    if (!m) return;
    const ty = !$("#cb").hidden, h = !!(R.cur && R.cur.k == "f") && ty && !R.kbDown, mode = h ? "h" : "v";
    m.classList.toggle("h", h);
    m.classList.toggle("ty", ty);
    m.classList.toggle("rr", ty && !!R.reply);
    const keep = m.dataset.mode != mode || (h ? Math.abs(m.scrollLeft) < 24 : m.scrollHeight - m.scrollTop - m.clientHeight < 48);
    m.dataset.mode = mode;
    const l = h ? R.msgs.slice(-60).reverse() : R.msgs;
    m.innerHTML = l.map((x) => `<div class="msg" data-m="${esc(x.mid)}">${x.rp ? `<div class="quo"><b>${esc(x.rp.n)}</b>${esc(x.rp.v)}</div>` : ""}<b style="color:${colOf(x.id || x.n)}">${esc(x.n)}</b>${esc(x.v)}</div>`).join("");
    if (keep) {
      if (h) m.scrollLeft = 0;
      else m.scrollTop = m.scrollHeight;
    }
  }
  function __init15() {
  }
  Object.defineProperty(globalThis, "chat", { configurable: true, get: () => chat, set: (v) => {
    chat = v;
  } });
  Object.defineProperty(globalThis, "cbi", { configurable: true, get: () => cbi, set: (v) => {
    cbi = v;
  } });
  Object.defineProperty(globalThis, "cbtn", { configurable: true, get: () => cbtn, set: (v) => {
    cbtn = v;
  } });
  Object.defineProperty(globalThis, "sendMsg", { configurable: true, get: () => sendMsg, set: (v) => {
    sendMsg = v;
  } });
  Object.defineProperty(globalThis, "addMsg", { configurable: true, get: () => addMsg, set: (v) => {
    addMsg = v;
  } });
  Object.defineProperty(globalThis, "paintMsgs", { configurable: true, get: () => paintMsgs, set: (v) => {
    paintMsgs = v;
  } });

  // src/app/08-media.ts
  var canCtl;
  var YTP;
  var SIY;
  var SIA;
  var LASTRES;
  function loadYT() {
    if (window.YT && YT.Player) return Promise.resolve();
    if (YTP) return YTP;
    YTP = new Promise((ok, no) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        try {
          prev && prev();
        } catch (e) {
        }
        ok();
      };
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      s.onerror = () => {
        s.remove();
        YTP = null;
        no(new Error("yt-script"));
      };
      document.head.append(s);
      setTimeout(() => {
        if (!(window.YT && YT.Player)) {
          YTP = null;
          no(new Error("yt-timeout"));
        }
      }, 12e3);
    });
    return YTP;
  }
  function ytId(q) {
    q = String(q || "").trim();
    let U;
    try {
      U = new URL(/^https?:\/\//i.test(q) ? q : /^(www\.|m\.|music\.)?(youtube\.com|youtu\.be|youtube-nocookie\.com)\//i.test(q) ? "https://" + q : "");
    } catch (e) {
      return "";
    }
    const h = U.hostname.toLowerCase().replace(/^(www\.|m\.|music\.)/, "");
    if (!["youtube.com", "youtu.be", "youtube-nocookie.com"].includes(h)) return "";
    let id = "";
    if (h == "youtu.be") id = U.pathname.split("/")[1] || "";
    else if (U.pathname == "/watch") id = U.searchParams.get("v") || "";
    else {
      const m = U.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/?#]+)/);
      id = m ? m[1] : "";
    }
    return /^[\w-]{11}$/.test(id) ? id : "";
  }
  function ytErr(res, d) {
    const e = d && d.error || {}, r = e.errors && e.errors[0] && e.errors[0].reason || "", m = String(e.message || "");
    if (r == "quotaExceeded" || r == "dailyLimitExceeded" || r == "rateLimitExceeded") return "سهمیه روزانه جستجوی یوتیوب تمام شده است؛ لینک مستقیم را امتحان کنید";
    if (r == "keyInvalid" || /API key not valid|API_KEY_INVALID/i.test(m)) return "کلید YouTube API نامعتبر است";
    if (r == "accessNotConfigured" || /has not been used|is disabled|SERVICE_DISABLED/i.test(m)) return "YouTube Data API برای این کلید فعال نیست";
    if (/referer|referrer|IP address|not authorized|API_KEY_HTTP_REFERRER_BLOCKED/i.test(m) || r == "ipRefererBlocked") return "کلید YouTube API برای این دامنه مجاز نیست";
    if (res && res.status == 403) return "دسترسی به YouTube API رد شد (۴۰۳)";
    return "جستجوی یوتیوب ناموفق بود" + (res ? " (HTTP " + res.status + ")" : "");
  }
  function mk() {
    const a = $("#k1"), b = $("#k2");
    if (a) a.className = R.kind == "m" ? "on" : "";
    if (b) b.className = R.kind == "f" ? "on" : "";
  }
  function kind(k) {
    R.kind = k;
    mk();
  }
  function stopMedia(b) {
    R.eqNA = "";
    clearInterval(R.tm);
    try {
      R.yt && R.yt.destroy();
    } catch (e) {
    }
    R.yt = null;
    R.cur = null;
    R.pl = false;
    $("#mx").innerHTML = "";
    drawMem();
    paintMsgs();
    if (b && canCtl()) bc({ t: "stop" });
  }
  function searchBusy(on) {
    R.searching = on;
    const b = document.querySelector("#sb .mg"), i = $("#q");
    if (b) {
      b.disabled = on;
      b.style.opacity = on ? ".45" : "";
    }
    if (i) i.style.opacity = on ? ".6" : "";
  }
  async function doSearch() {
    if (!R || R.searching) return;
    const q = $("#q").value.trim();
    if (!q) return;
    if (!canCtl()) return toast("جستجو برای شما فعال نیست");
    if (!R.kind) {
      R.kind = "m";
      mk();
    }
    if (R.kind == "f" && R.cam) return toast("ابتدا دوربین را ببندید");
    let id = ytId(q), items = [];
    if (!id) {
      const ah = apId(q);
      if (ah) return playAparat(ah, R.kind);
    }
    if (!id && R.src == "ap") return apSearch(q);
    if (!id && /^https?:\/\//i.test(q)) return toast("لینک یوتیوب معتبر نیست یا شناسه ویدیو کامل نیست");
    if (!id) {
      if (!CONFIG.YT_KEY && !CONFIG.YT_PROXY) return toast("جستجوی نامی نیاز به کلید YouTube API دارد؛ فعلاً لینک را بچسبانید");
      searchBusy(true);
      const enc = encodeURIComponent(q), tries = [];
      if (CONFIG.YT_PROXY) tries.push({ u: CONFIG.YT_PROXY + "?q=" + enc, h: { apikey: CONFIG.SB_KEY } });
      if (CONFIG.YT_KEY) tries.push({ u: "https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=1&videoEmbeddable=true&q=" + enc + "&key=" + encodeURIComponent(CONFIG.YT_KEY), h: {} });
      let lastErr = "", hit = false;
      for (const t of tries) {
        const c = new AbortController(), tm = setTimeout(() => c.abort(), 7e3);
        try {
          const res = await fetch(t.u, { headers: t.h, signal: c.signal });
          let d = null;
          try {
            d = await res.json();
          } catch (e) {
          }
          if (res.ok && d && Array.isArray(d.items)) {
            items = d.items.filter((x) => x && x.id && x.id.videoId).slice(0, 5);
            hit = true;
            break;
          }
          lastErr = ytErr(res, d);
        } catch (e) {
          lastErr = e && e.name == "AbortError" ? "جستجو طول کشید؛ اینترنت را بررسی کنید" : "اتصال به یوتیوب برقرار نشد؛ اینترنت را بررسی کنید";
        } finally {
          clearTimeout(tm);
        }
      }
      if (!hit) {
        searchBusy(false);
        return toast(lastErr || "جستجوی یوتیوب ناموفق بود");
      }
      searchBusy(false);
      if (!R) return;
    }
    if (!id && items.length) return resDlg(items.map((x) => {
      const sn = x.snippet || {}, th = sn.thumbnails && (sn.thumbnails.medium || sn.thumbnails.default);
      return { src: "yt", id: x.id.videoId, title: sn.title || "", ch: sn.channelTitle || "", th: th && th.url || "" };
    }));
    if (!id) return toast("نتیجه‌ای پیدا نشد؛ لینک یوتیوب را امتحان کنید");
    return playPick(id, R.kind);
  }
  function srcSet(v) {
    if (!R) return;
    R.src = v;
    const a = $("#s1"), b = $("#s2");
    if (a) a.className = "srcb" + (v == "yt" ? " on" : "");
    if (b) b.className = "srcb" + (v == "ap" ? " on" : "");
  }
  function apId(q) {
    const m = String(q || "").trim().match(/^(?:https?:\/\/)?(?:www\.)?aparat\.com\/(?:v|embed)\/([A-Za-z0-9]{3,12})(?:[/?#]|$)/i);
    return m ? m[1] : "";
  }
  function apWalk(o, f, d) {
    d = d || 0;
    if (!o || typeof o != "object" || d > 8) return;
    if (Array.isArray(o)) {
      o.forEach((x) => apWalk(x, f, d + 1));
      return;
    }
    f(o);
    for (const k in o) apWalk(o[k], f, d + 1);
  }
  function apList(d) {
    const out = [], seen = /* @__PURE__ */ new Set();
    apWalk(d, (o) => {
      const h = o.hash_id || o.uid, t = o.title;
      if (typeof h == "string" && /^[A-Za-z0-9]{3,12}$/.test(h) && typeof t == "string" && t && !seen.has(h)) {
        seen.add(h);
        let th = "";
        for (const k of ["big_poster", "small_poster", "thumbnail", "thumb", "poster", "image"]) {
          const v = o[k];
          if (typeof v == "string" && /^https:\/\//.test(v)) {
            th = v;
            break;
          }
        }
        let ch = typeof o.username == "string" ? o.username : "";
        if (!ch) {
          const ow = o.owner || o.user || o.channel;
          if (ow && typeof ow == "object") ch = ow.name || ow.username || "";
        }
        out.push({ src: "ap", id: h, title: t, ch: String(ch || ""), th });
      }
    });
    return out.slice(0, 5);
  }
  function apStream(d, k) {
    const c = [];
    let hls = "", fl = "";
    apWalk(d, (o) => {
      if (Array.isArray(o.urls) && o.profile) {
        const u = o.urls.find((x) => typeof x == "string" && /^https:\/\//.test(x));
        if (u) c.push({ p: parseInt(o.profile) || 0, u });
      }
      if (typeof o.hls_link == "string" && /^https:\/\//.test(o.hls_link)) hls = hls || o.hls_link;
      if (typeof o.file_link == "string" && /^https:\/\//.test(o.file_link)) fl = fl || o.file_link;
    });
    if (c.length) {
      c.sort((a, b) => a.p - b.p);
      if (k == "m") return c[0].u;
      const g = c.filter((x) => x.p <= 720);
      return (g.length ? g[g.length - 1] : c[0]).u;
    }
    return fl || hls || "";
  }
  async function apJson(direct, pq) {
    const tries = [{ u: direct, h: {} }];
    if (CONFIG.AP_PROXY) tries.push({ u: CONFIG.AP_PROXY + "?" + pq, h: { apikey: CONFIG.SB_KEY } });
    for (const t of tries) {
      const c = new AbortController(), tm = setTimeout(() => c.abort(), 7e3);
      try {
        const r = await fetch(t.u, { headers: t.h, signal: c.signal });
        if (r.ok) {
          const d = await r.json();
          if (d && typeof d == "object") return d;
        }
      } catch (e) {
      } finally {
        clearTimeout(tm);
      }
    }
    return null;
  }
  async function apSearch(q) {
    searchBusy(true);
    const d = await apJson("https://www.aparat.com/api/fa/v1/video/video/search/text/" + encodeURIComponent(q) + "?type_search=search", "op=search&q=" + encodeURIComponent(q));
    searchBusy(false);
    if (!R) return;
    if (!d) return toast("اتصال به آپارات برقرار نشد؛ اینترنت را بررسی کنید");
    const it = apList(d);
    if (!it.length) return toast("نتیجه‌ای در آپارات پیدا نشد");
    resDlg(it);
  }
  async function playAparat(h, k) {
    if (!R || !canCtl()) return;
    k = k || R.kind || "m";
    if (k == "f" && R.cam) return toast("ابتدا دوربین را ببندید");
    searchBusy(true);
    const d = await apJson("https://www.aparat.com/etc/api/video/videohash/" + h, "op=video&h=" + h);
    searchBusy(false);
    if (!R) return;
    const u = d ? apStream(d, k) : "";
    if (!u) return toast("پخش این ویدیوی آپارات ممکن نشد");
    if (!okUrl(u)) return toast("لینک پخش این ویدیو برای همگام‌سازی خیلی طولانی است");
    try {
      await play("", k, 0, u, S.id);
    } catch (e) {
      return toast("پخش ناموفق بود");
    }
    if (R && R.cur && R.cur.u == u) bc({ t: "media", id: "", k, u, by: S.id });
  }
  async function playPick(id, k) {
    if (!R || !canCtl()) return;
    if (k == "f" && R.cam) return toast("ابتدا دوربین را ببندید");
    R.kind = k;
    mk();
    try {
      await play(id, k, 0, "", S.id);
    } catch (e) {
      return toast("پخش‌کننده یوتیوب بارگذاری نشد؛ اینترنت را بررسی کنید");
    }
    if (R && R.cur && R.cur.id == id) bc({ t: "media", id, k, by: S.id });
  }
  function resDlg(items) {
    LASTRES = items;
    const old = document.getElementById("rsm");
    old && old.remove();
    const m = document.createElement("div");
    m.className = "mask";
    m.id = "rsm";
    const rows = items.map((it, i) => `<div class="rsr"><div class="rsh"><span class="rsi" data-i="${i}">${esc(String(it.ch || "").slice(0, 1) || "▶")}</span><div class="rst"><div class="rsn">${esc(it.title || "")}</div><div class="rsc">${esc(it.ch || "")}</div></div></div><div class="row"><button class="btn" data-k="m" data-i="${i}">موسیقی</button><button class="btn g" data-k="f" data-i="${i}">ویدیو</button></div></div>`).join("");
    m.innerHTML = `<div class="dlg lkd rsd"><button class="lkx" aria-label="بستن">✕</button><p class="lkt">نتیجه‌ها</p><div class="rsl">${rows}</div></div>`;
    document.body.append(m);
    const x = () => m.remove();
    m.querySelector(".lkx").onclick = x;
    m.onclick = (e) => {
      if (e.target == m) x();
    };
    m.querySelectorAll(".rsi").forEach((el) => {
      const u = items[+el.dataset.i].th;
      if (u && /^https:\/\//.test(u)) {
        const im = new Image();
        im.onload = () => {
          el.textContent = "";
          el.style.backgroundImage = "url('" + u.replace(/'/g, "%27") + "')";
        };
        im.src = u;
      }
    });
    m.querySelectorAll("button[data-k]").forEach((b) => b.onclick = () => {
      const it = items[+b.dataset.i];
      x();
      it.src == "ap" ? playAparat(it.id, b.dataset.k) : playPick(it.id, b.dataset.k);
    });
  }
  function h5(el) {
    return { el, playVideo() {
      el.play().catch(() => {
      });
    }, pauseVideo() {
      el.pause();
    }, seekTo(t) {
      try {
        el.currentTime = t;
      } catch (e) {
      }
    }, getCurrentTime() {
      return el.currentTime || 0;
    }, getDuration() {
      return isFinite(el.duration) ? el.duration : 0;
    }, setPlaybackQuality() {
    }, destroy() {
      el.onplay = el.onpause = el.onended = el.onerror = null;
      try {
        el.pause();
        el.removeAttribute("src");
        el.load();
      } catch (e) {
      }
    } };
  }
  function plNow() {
    return R.pl || R.ap ? 1 : 0;
  }
  function posNow() {
    return R.ap ? R.ap.t + (Date.now() - R.ap.at) / 1e3 : R.yt && R.yt.getCurrentTime ? R.yt.getCurrentTime() : 0;
  }
  function mstate(s) {
    if (!R) return;
    R.pl = s == 1;
    const b = $("#ppb");
    if (b) b.textContent = R.pl ? "❚❚" : "▶";
    const a = $("#ppa");
    if (a) a.textContent = R.pl ? "❚❚" : "▶";
    if (s == 2) {
      if (R.rem) R.ap = null;
      else if (!R.up && R.yt && R.yt.getCurrentTime) R.ap = { t: R.yt.getCurrentTime(), at: Date.now() };
    }
    if (s == 1) {
      R.up = 0;
      if (R.ap && R.yt) {
        R.yt.seekTo(R.ap.t + (Date.now() - R.ap.at) / 1e3, true);
        R.ap = null;
      }
    }
    if (s == 1 && canCtl() && !R.rem && !quiet()) bc({ t: "ctl", a: s == 1 ? "play" : "pause" });
    if (s == 0) onEnded();
  }
  function onEnded() {
    if (R && R.cur && R.cur.by == S.id && R.pq.length) nextQ();
  }
  function mediaErr(c) {
    if (!R || !R.cur) return;
    const fid = R.cur.id, emb = c == 101 || c == 150;
    toast(emb ? "صاحب این ویدیو اجازه‌ی پخش در اپ را نداده؛ نتیجه‌ی دیگری را انتخاب کنید" : "این رسانه قابل پخش نیست" + (c ? " (کد " + c + ")" : "") + " · v8");
    const mine = R.cur.by == S.id;
    if (!mine) setTimeout(() => toast("یوتیوب این ویدیو را روی گوشی شما باز نکرد" + (c ? " (کد " + c + ")" : "") + "؛ VPN را خاموش یا کشورش را عوض کنید"), 50);
    stopMedia();
    if (mine) {
      if (R.pq.length) nextQ();
      else bc({ t: "stop" });
    }
    if (emb && mine && LASTRES && !R.pq.length) {
      const rest = LASTRES.filter((x) => x.id != fid);
      if (rest.length) setTimeout(() => resDlg(rest), 500);
    }
  }
  async function play(id, k, t0, u, by) {
    if (!R) return;
    if (!u) {
      await loadYT();
      if (!R) return;
    }
    stopMedia();
    R.ap = null;
    R.up = 0;
    R.kind = k;
    mk();
    R.cur = { id: id || "", k, u: u || "", by: by || "" };
    const c = canCtl() ? `<button ${k == "f" ? "" : 'class="pp" '}onclick="closeMedia()">${k == "f" ? "بستن" : "✕"}</button>` : "";
    $("#mx").innerHTML = k == "f" ? `<div id="fw"><div id="ytp"></div><div class="ov"><button id="fsb" onclick="fs()">تمام صفحه</button><button id="lnd" onclick="land()">افقی</button>${c}${canCtl() ? '<button id="ppa" aria-label="توقف/پخش همه" style="color:#b5b5b5;min-width:34px" onclick="pp()">' + (R.pl ? "❚❚" : "▶") + "</button>" : ""}${RY2.eqBtn(k)}</div></div>` : `<div id="mp"><div id="ytm"><div id="ytp"></div></div><button class="pp" id="ppb" onclick="pp()">▶</button><input type="range" id="sk" min="0" max="100" step="0.1" value="0" oninput="R.drag=1" onchange="seek(this.value)">${c}${RY2.eqBtn(k)}</div>`;
    drawMem();
    paintMsgs();
    if (u) {
      const el = document.createElement(k == "f" ? "video" : "audio");
      el.id = "ytp";
      el.preload = "auto";
      el.setAttribute("playsinline", "");
      if (k == "f") el.controls = true;
      el.onplay = () => mstate(1);
      el.onpause = () => {
        if (!el.ended) mstate(2);
      };
      el.onended = () => mstate(0);
      el.crossOrigin = "anonymous";
      el.onerror = () => {
        if (el.crossOrigin && !el.dataset.nc) {
          el.dataset.nc = 1;
          el.removeAttribute("crossorigin");
          const t02 = el.currentTime;
          el.src = u;
          if (t02) el.addEventListener("loadedmetadata", () => {
            try {
              el.currentTime = t02;
            } catch (e) {
            }
          }, { once: true });
          el.play().catch(() => {
          });
          R && (R.eqNA = "cors");
        } else mediaErr();
      };
      el.addEventListener("canplay", () => {
        if (el.crossOrigin) RY2.eqAttach(el);
      }, { once: true });
      if (t0) el.addEventListener("loadedmetadata", () => {
        try {
          el.currentTime = t0;
        } catch (e) {
        }
      }, { once: true });
      $("#ytp").replaceWith(el);
      el.src = u;
      R.yt = h5(el);
      el.play().catch(() => {
      });
    } else {
      const par = $("#ytp").parentNode;
      const mkP = (alt) => {
        const cfg = { width: "100%", height: "100%", videoId: id, playerVars: { autoplay: 1, playsinline: 1, rel: 0, controls: k == "f" ? 1 : 0, modestbranding: 1, vq: "hd1080" }, events: {
          onReady: (e) => {
            try {
              e.target.setPlaybackQuality("hd1080");
            } catch (x) {
            }
            if (t0) e.target.seekTo(t0, true);
            e.target.playVideo();
          },
          onStateChange: (e) => mstate(e.data),
          onError: (e) => {
            const c2 = e && e.data;
            if (!alt && (c2 == 101 || c2 == 150 || c2 == 153) && R && R.cur && R.cur.id == id && par.isConnected) {
              clearInterval(R.tm);
              try {
                R.yt.destroy();
              } catch (x) {
              }
              const d = document.createElement("div");
              d.id = "ytp";
              par.insertBefore(d, par.firstChild);
              mkP(1);
              R.tm = setInterval(tick, 500);
              return;
            }
            mediaErr(c2);
          }
        } };
        if (alt) cfg.host = "https://www.youtube-nocookie.com";
        else cfg.playerVars.origin = location.origin;
        R.yt = new YT.Player("ytp", cfg);
      };
      mkP(0);
    }
    R.tm = setInterval(tick, 500);
    RY2.eqApply();
  }
  function tick() {
    const y = R && R.yt;
    if (!y || !y.getCurrentTime) return;
    RY2.syncTick(y);
    const s = $("#sk"), d = y.getDuration(), t = y.getCurrentTime();
    if (s && d && !R.drag) s.value = t / d * 100;
    if (R.pl && canCtl() && !R.rem && !quiet()) {
      if (R.lt != null && Math.abs(t - R.lt - 0.5) > 2) bc({ t: "ctl", a: "seek", v: t });
      R.lt = t;
    } else R.lt = null;
  }
  function rem() {
    R.rem = 1;
    clearTimeout(R.rt);
    R.rt = setTimeout(() => R.rem = 0, 2500);
  }
  function seek(v) {
    const d = R.yt && R.yt.getDuration();
    R.drag = 0;
    if (!d) return;
    const t = v / 100 * d;
    R.yt.seekTo(t, true);
    if (canCtl()) bc({ t: "ctl", a: "seek", v: t });
  }
  function pp() {
    if (!R.yt) return;
    R.up = R.pl ? 1 : 0;
    R.ap = null;
    const w = !R.pl;
    w ? R.yt.playVideo() : R.yt.pauseVideo();
    if (canCtl()) bc({ t: "ctl", a: w ? "play" : "pause" });
  }
  function ctl(d) {
    const y = R.yt;
    if (!y) return;
    rem();
    R.ap = null;
    if (d.a == "play") y.playVideo();
    else if (d.a == "pause") y.pauseVideo();
    else if (d.a == "seek") y.seekTo(d.v, true);
  }
  function fs() {
    const w = $("#fw");
    if (!w) return;
    const on = w.classList.toggle("fsx");
    $("#fsb").textContent = on ? "بازگشت" : "تمام صفحه";
    if (on) {
      R.nat = 0;
      try {
        const q = (w.requestFullscreen || w.webkitRequestFullscreen).call(w);
        if (q && q.then) q.then(() => R.nat = 1).catch(() => {
        });
      } catch (e) {
      }
    } else {
      w.classList.remove("land");
      $("#lnd").textContent = "افقی";
      try {
        screen.orientation.unlock();
      } catch (e) {
      }
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {
      });
    }
  }
  function land() {
    const w = $("#fw");
    if (!w || !w.classList.contains("fsx")) return;
    const b = $("#lnd");
    if (b.textContent == "افقی") {
      b.textContent = "عمودی";
      const so = screen.orientation;
      if (so && so.lock && document.fullscreenElement) so.lock("landscape").catch(() => w.classList.add("land"));
      else w.classList.add("land");
    } else {
      b.textContent = "افقی";
      w.classList.remove("land");
      try {
        screen.orientation.unlock();
      } catch (e) {
      }
    }
  }
  function __init16() {
    ;
    canCtl = () => isAdm() || R.mem;
    ;
    YTP = null;
    ;
    SIY = '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="4" fill="#e53935" stroke="none"/><path d="M10 9.5v5l4.5-2.5z" fill="#fff" stroke="none"/></svg>';
    ;
    SIA = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#ec1f6d" stroke="none"/><path d="M10.2 8.5v7l5.6-3.5z" fill="#fff" stroke="none"/></svg>';
    ;
    LASTRES = null;
    document.addEventListener("fullscreenchange", () => {
      if (!document.fullscreenElement && R && R.nat) {
        R.nat = 0;
        const w = $("#fw");
        if (w) {
          w.classList.remove("fsx", "land");
          $("#fsb").textContent = "تمام صفحه";
          $("#lnd").textContent = "افقی";
        }
      }
    });
  }
  Object.defineProperty(globalThis, "canCtl", { configurable: true, get: () => canCtl });
  Object.defineProperty(globalThis, "YTP", { configurable: true, get: () => YTP, set: (v) => {
    YTP = v;
  } });
  Object.defineProperty(globalThis, "loadYT", { configurable: true, get: () => loadYT, set: (v) => {
    loadYT = v;
  } });
  Object.defineProperty(globalThis, "ytId", { configurable: true, get: () => ytId, set: (v) => {
    ytId = v;
  } });
  Object.defineProperty(globalThis, "ytErr", { configurable: true, get: () => ytErr, set: (v) => {
    ytErr = v;
  } });
  Object.defineProperty(globalThis, "mk", { configurable: true, get: () => mk, set: (v) => {
    mk = v;
  } });
  Object.defineProperty(globalThis, "kind", { configurable: true, get: () => kind, set: (v) => {
    kind = v;
  } });
  Object.defineProperty(globalThis, "stopMedia", { configurable: true, get: () => stopMedia, set: (v) => {
    stopMedia = v;
  } });
  Object.defineProperty(globalThis, "searchBusy", { configurable: true, get: () => searchBusy, set: (v) => {
    searchBusy = v;
  } });
  Object.defineProperty(globalThis, "doSearch", { configurable: true, get: () => doSearch, set: (v) => {
    doSearch = v;
  } });
  Object.defineProperty(globalThis, "SIY", { configurable: true, get: () => SIY });
  Object.defineProperty(globalThis, "SIA", { configurable: true, get: () => SIA });
  Object.defineProperty(globalThis, "srcSet", { configurable: true, get: () => srcSet, set: (v) => {
    srcSet = v;
  } });
  Object.defineProperty(globalThis, "apId", { configurable: true, get: () => apId, set: (v) => {
    apId = v;
  } });
  Object.defineProperty(globalThis, "apWalk", { configurable: true, get: () => apWalk, set: (v) => {
    apWalk = v;
  } });
  Object.defineProperty(globalThis, "apList", { configurable: true, get: () => apList, set: (v) => {
    apList = v;
  } });
  Object.defineProperty(globalThis, "apStream", { configurable: true, get: () => apStream, set: (v) => {
    apStream = v;
  } });
  Object.defineProperty(globalThis, "apJson", { configurable: true, get: () => apJson, set: (v) => {
    apJson = v;
  } });
  Object.defineProperty(globalThis, "apSearch", { configurable: true, get: () => apSearch, set: (v) => {
    apSearch = v;
  } });
  Object.defineProperty(globalThis, "playAparat", { configurable: true, get: () => playAparat, set: (v) => {
    playAparat = v;
  } });
  Object.defineProperty(globalThis, "playPick", { configurable: true, get: () => playPick, set: (v) => {
    playPick = v;
  } });
  Object.defineProperty(globalThis, "resDlg", { configurable: true, get: () => resDlg, set: (v) => {
    resDlg = v;
  } });
  Object.defineProperty(globalThis, "h5", { configurable: true, get: () => h5, set: (v) => {
    h5 = v;
  } });
  Object.defineProperty(globalThis, "plNow", { configurable: true, get: () => plNow, set: (v) => {
    plNow = v;
  } });
  Object.defineProperty(globalThis, "posNow", { configurable: true, get: () => posNow, set: (v) => {
    posNow = v;
  } });
  Object.defineProperty(globalThis, "mstate", { configurable: true, get: () => mstate, set: (v) => {
    mstate = v;
  } });
  Object.defineProperty(globalThis, "onEnded", { configurable: true, get: () => onEnded, set: (v) => {
    onEnded = v;
  } });
  Object.defineProperty(globalThis, "LASTRES", { configurable: true, get: () => LASTRES, set: (v) => {
    LASTRES = v;
  } });
  Object.defineProperty(globalThis, "mediaErr", { configurable: true, get: () => mediaErr, set: (v) => {
    mediaErr = v;
  } });
  Object.defineProperty(globalThis, "play", { configurable: true, get: () => play, set: (v) => {
    play = v;
  } });
  Object.defineProperty(globalThis, "tick", { configurable: true, get: () => tick, set: (v) => {
    tick = v;
  } });
  Object.defineProperty(globalThis, "rem", { configurable: true, get: () => rem, set: (v) => {
    rem = v;
  } });
  Object.defineProperty(globalThis, "seek", { configurable: true, get: () => seek, set: (v) => {
    seek = v;
  } });
  Object.defineProperty(globalThis, "pp", { configurable: true, get: () => pp, set: (v) => {
    pp = v;
  } });
  Object.defineProperty(globalThis, "ctl", { configurable: true, get: () => ctl, set: (v) => {
    ctl = v;
  } });
  Object.defineProperty(globalThis, "fs", { configurable: true, get: () => fs, set: (v) => {
    fs = v;
  } });
  Object.defineProperty(globalThis, "land", { configurable: true, get: () => land, set: (v) => {
    land = v;
  } });

  // src/app/22-royal-supabase.ts
  var RY2;
  function __init17() {
    ;
    RY2 = {
      API: CONFIG.SB_URL + "/functions/v1/royal-voice",
      me: null,
      meT: 0,
      bt: 0,
      w60: 0,
      G: null,
      syncN: 0,
      sv: 0,
      tgData() {
        try {
          const d = Telegram.WebApp.initData;
          if (d) return d;
        } catch (e) {
        }
        return TGHASH;
      },
      async api(a, b) {
        const r = await fetch(this.API, { method: "POST", headers: { "Content-Type": "application/json", "apikey": CONFIG.SB_KEY }, body: JSON.stringify({ ...b, action: a, initData: this.tgData() }) });
        let j = {};
        try {
          j = await r.json();
        } catch (e) {
        }
        if (!r.ok || j.error) {
          const e = new Error(j.error || "HTTP " + r.status);
          e.code = j.error || "http_" + r.status;
          e.status = r.status;
          throw e;
        }
        return j;
      },
      async status(f) {
        if (!f && this.me && Date.now() - this.meT < 15e3) return this.me;
        try {
          this.me = await this.api("me");
          this.meT = Date.now();
          this.err = "";
        } catch (e) {
          this.me = null;
          this.err = e.code || e.message || "?";
        }
        return this.me;
      },
      fmt(s) {
        s = Math.max(0, Math.round(s || 0));
        return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
      },
      async gate() {
        if (!this.tgData()) {
          toast("میزبانی فقط داخل تلگرام ممکن است (کد " + (window.Telegram ? 1 : 0) + (location.hash.includes("tgWebApp") ? 1 : 0) + (window.TelegramWebviewProxy ? 1 : 0) + ")");
          return false;
        }
        const m = await this.status(1);
        if (!m) {
          toast("اتصال به سرور ROYAL برقرار نشد (" + (this.err || "?") + ")");
          return false;
        }
        if (!m.tg) {
          const W = { bad_hash: "امضای تلگرام معتبر نیست", no_bot_token: "راه‌اندازی سرور کامل نیست", expired: "نشست تلگرام قدیمی شده؛ مینی‌اپ را ببندید و دوباره باز کنید" };
          toast("هویت تلگرام تأیید نشد: " + (W[m.reason] || m.reason || "?"));
          return false;
        }
        if (m.can_host) return true;
        this.expired(0);
        return false;
      },
      expired(inRoom) {
        if (this.dl && document.body.contains(this.dl)) return;
        this.dl = dlg(
          `<p><b>فرصت رایگان ۱۰ دقیقه‌ای میزبانی تمام شد</b></p><p class="sub">برای میزبانی اتاق یا تماس باید اشتراک تهیه کنید. پیوستن به اتاق‌های دیگران همیشه رایگان است.</p>`,
          [["خرید اشتراک", "", () => {
            RY2.buy();
            return false;
          }], [inRoom ? "پایان تماس" : "بستن", "r", () => {
            if (inRoom && R) exit();
          }]]
        );
      },
      fail(e) {
        const c = e.code;
        if (c == "trial_over") return this.expired(1);
        const M = { not_room_owner: "این اتاق متعلق به کاربر دیگری است؛ از لینک دعوت او وارد شوید", room_not_found: "اتاق پیدا نشد یا هنوز توسط میزبان ساخته نشده", tg_required: "میزبانی فقط داخل تلگرام ممکن است", identity_taken: "این شناسه در اتاق متعلق به کاربر دیگری است" };
        toast(M[c] || "اتصال برقرار نشد: " + (e.message || ""));
        if (R && M[c]) exit();
      },
      beatStart() {
        clearInterval(this.bt);
        this.w60 = 0;
        if (!R || !R.hosting) return;
        this.bt = setInterval(() => this.beat(), 1e4);
      },
      async beat() {
        const r = R;
        if (!r || !r.lk || !r.hosting) return;
        try {
          const j = await this.api("beat", { room: r.id });
          if (j.expired) return this.expired(1);
          const e = j.ent;
          if (e && !e.sub_active && !e.owner && e.trial_left != null && e.trial_left <= 60 && !this.w60) {
            this.w60 = 1;
            toast("کمتر از ۱ دقیقه از فرصت رایگان باقی مانده");
          }
        } catch (e) {
        }
      },
      stop() {
        clearInterval(this.bt);
        if (R && R.hosting && R.id) this.api("stop", { room: R.id }).catch(() => {
        });
      },
      async setAdmin(id, op) {
        try {
          await this.api("room_admin", { room: R.id, identity: id, op });
          return true;
        } catch (e) {
          toast(e.code == "target_not_verified" ? "این کاربر با تلگرام تأیید نشده است" : "تغییر مدیر انجام نشد");
          return false;
        }
      },
      /* ---- تنظیمات / خرید ---- */
      async drawSettings() {
        const b = document.getElementById("ryBox");
        if (!b) return;
        const m = await this.status(1);
        if (!m) {
          b.innerHTML = `<div class="list"><div class="li" onclick="RY.drawSettings()"><span>اتصال به سرور ROYAL برقرار نشد</span><span class="sub">${esc(this.err || "?")} · تلاش دوباره</span></div></div>`;
          return;
        }
        if (!m.tg) {
          b.innerHTML = `<div class="list"><div class="li"><span>اشتراک ROYAL</span><span class="sub">برای میزبانی، داخل تلگرام باز کنید</span></div></div>`;
          return;
        }
        const s = m.sub, t = m.trial;
        b.innerHTML = `<div class="list"><div class="li"><span>اشتراک ROYAL</span><span class="sub">${m.owner ? "مالک (نامحدود)" : s.active ? "فعال تا " + esc(new Date(s.ends_at).toLocaleDateString(LOC())) : "بدون اشتراک"}</span></div>
  ${m.owner ? "" : `<div class="li"><span>فرصت رایگان میزبانی</span><span class="sub">${this.fmt(t.left)} از ${this.fmt(t.limit)}</span></div>`}
  <div class="li" onclick="RY.buy()"><span>درخواست خرید / تمدید اشتراک</span><span class="sub">›</span></div>
  ${m.owner ? `<div class="li" onclick="RY.panel()"><span>مدیریت اشتراک‌ها</span><span class="sub">›</span></div>` : ""}</div>`;
      },
      async buy() {
        const username = (TGU || "").trim();
        const telegramId = (TGID || "").trim();
        const displayName = (S && S.name ? String(S.name) : "").trim();
        const details = [
          "سلام، برای خرید یا تمدید اشتراک میزبانی ROYAL راهنمایی می‌خواهم.",
          displayName ? "نام نمایشی: " + displayName : "",
          username ? "یوزرنیم تلگرام: @" + username : "",
          telegramId ? "شناسه تلگرام: " + telegramId : "",
          "لطفاً راهنمایی‌ام کنید."
        ].filter(Boolean).join("\n");
        const url = "https://t.me/" + CONFIG.OWNER_TG + "?text=" + encodeURIComponent(details);
        try {
          const W = window.Telegram && Telegram.WebApp;
          if (W && typeof W.openTelegramLink === "function") W.openTelegramLink(url);
          else window.open(url, "_blank", "noopener,noreferrer");
        } catch (e) {
          window.location.href = url;
        }
      },
      async panel() {
        dlg(
          `<p><b>مدیریت اشتراک</b></p><input id="ryT" inputmode="numeric" placeholder="شناسه عددی تلگرام کاربر"><div id="ryU" class="sub"></div>
  <p class="sub">تنظیمات خرید</p><input id="ryP" inputmode="decimal" placeholder="قیمت"><input id="ryD" inputmode="numeric" placeholder="مدت اشتراک (روز)"><input id="ryC" placeholder="واحد پول">
  <p class="sub">سفارش‌های در انتظار</p><div id="ryO"></div><button class="btn g" id="ryLb" style="width:100%;margin-top:6px" onclick="RY.togLog()">گزارش تغییرات ▾</button><div id="ryL" hidden></div>`,
          [["جست‌وجو", "", () => {
            RY2.admFind();
            return false;
          }], ["ذخیره تنظیمات", "", () => {
            RY2.admSave();
            return false;
          }], ["بستن", "g"]]
        );
        try {
          const j = await this.api("adm_init");
          $("#ryP").value = j.settings.price;
          $("#ryD").value = j.settings.duration_days;
          $("#ryC").value = j.settings.currency;
          this.admLists(j);
        } catch (e) {
          toast("دسترسی مجاز نیست");
        }
      },
      togLog() {
        const l = $("#ryL"), b = $("#ryLb");
        if (!l) return;
        l.hidden = !l.hidden;
        if (b) b.textContent = "گزارش تغییرات " + (l.hidden ? "▾" : "▴");
      },
      admLists(j) {
        const o = $("#ryO"), l = $("#ryL");
        if (!o) return;
        o.innerHTML = (j.orders || []).map((x) => `<div class="li"><span>${esc(x.tg_id)} · ${esc(x.amount)}</span><button onclick="RY.admConfirm('${esc(x.id)}')">تأیید پرداخت</button></div>`).join("") || '<div class="sub">—</div>';
        l.innerHTML = (j.log || []).map((x) => `<div class="sub">${esc(new Date(x.at).toLocaleString(LOC()))} · ${esc(x.action)} · ${esc(x.target_tg ?? "")}</div>`).join("") || '<div class="sub">—</div>';
      },
      nd(v) {
        return String(v || "").replace(/[۰-۹]/g, (c) => c.charCodeAt(0) - 1776).replace(/[٠-٩]/g, (c) => c.charCodeAt(0) - 1632).replace(/\D/g, "");
      },
      async admFind() {
        const tg = this.nd($("#ryT").value);
        if (!tg) return toast("شناسه عددی تلگرام را وارد کنید");
        try {
          const j = await this.api("adm_user", { tg });
          const s = j.sub, d = s.left_sec ? Math.ceil(s.left_sec / 86400) : 0;
          $("#ryU").innerHTML = `<b>${esc(j.tg)}</b> — ${j.owner ? "مالک" : s.active ? "فعال" : s.status == "canceled" ? "لغو شده" : s.ends_at ? "منقضی" : "بدون اشتراک"}<br>شروع: ${s.starts_at ? esc(new Date(s.starts_at).toLocaleDateString(LOC())) : "—"} · پایان: ${s.ends_at ? esc(new Date(s.ends_at).toLocaleDateString(LOC())) : "—"} · باقی‌مانده: ${d} روز<br>آزمایشی: ${this.fmt(j.trial.left)} باقی<br>
   <div style="display:flex;gap:6px;margin:8px 0"><input id="ryN" inputmode="numeric" placeholder="تعداد روز (از ۱ به بالا)"><button class="btn" style="flex:none" onclick="RY.admGrantDays(${+j.tg})">اعطا</button></div>
   <button onclick="RY.admGrant(${+j.tg},1)">۱ ماه</button> <button onclick="RY.admGrant(${+j.tg},2)">۲ ماه</button> <button onclick="RY.admGrant(${+j.tg},3)">۳ ماه</button> <button id="ryX" onclick="RY.admCancel(${+j.tg})">غیرفعال کردن اشتراک</button>`;
        } catch (e) {
          toast(e.status == 403 || e.code == "forbidden" ? "دسترسی ندارید" : "خطا: " + (e.code || e.message || "?"));
        }
      },
      async admGrant(tg, mo) {
        try {
          await this.api("adm_grant", { tg, months: mo });
          toast("انجام شد (در صورت فعال بودن، به پایان فعلی اضافه شد)");
          $("#ryT").value = tg;
          this.admFind();
          this.admReload();
        } catch (e) {
          toast("انجام نشد: " + (e.code || e.message || "?"));
        }
      },
      async admGrantDays(tg) {
        const n = parseInt(this.nd(($("#ryN") || {}).value), 10);
        if (!(n >= 1 && n <= 3650)) return toast("تعداد روز باید بین ۱ و ۳۶۵۰ باشد");
        try {
          await this.api("adm_grant", { tg, days: n });
          toast(n.toLocaleString(LOC()) + " روز اضافه شد");
          $("#ryT").value = tg;
          this.admFind();
          this.admReload();
        } catch (e) {
          if (n % 30 == 0 && n / 30 <= 3) {
            try {
              await this.api("adm_grant", { tg, months: n / 30 });
              toast("انجام شد");
              $("#ryT").value = tg;
              this.admFind();
              this.admReload();
              return;
            } catch (e2) {
              e = e2;
            }
          }
          toast("انجام نشد: " + (e.code || e.message || "?"));
        }
      },
      async admCancel(tg) {
        const b = $("#ryX");
        if (b && !b.dataset.sure) {
          b.dataset.sure = 1;
          const o = b.textContent;
          b.textContent = "مطمئنی؟ دوباره بزن";
          setTimeout(() => {
            if (b.isConnected) {
              delete b.dataset.sure;
              b.textContent = o;
            }
          }, 4e3);
          return;
        }
        try {
          await this.api("adm_cancel", { tg });
          toast("اشتراک غیرفعال شد");
          this.admFind();
          this.admReload();
        } catch (e) {
          toast("انجام نشد: " + (e.code || e.message || "?"));
        }
      },
      async admSave() {
        try {
          await this.api("adm_settings", { price: $("#ryP").value, duration_days: $("#ryD").value, currency: $("#ryC").value });
          toast("ذخیره شد");
          this.admReload();
        } catch (e) {
          toast("مقادیر نامعتبر است");
        }
      },
      async admConfirm(id) {
        try {
          await this.api("adm_confirm", { order_id: id });
          toast("پرداخت تأیید و اشتراک فعال شد");
          this.admReload();
        } catch (e) {
          toast("انجام نشد");
        }
      },
      async admReload() {
        try {
          this.admLists(await this.api("adm_init"));
        } catch (e) {
        }
      },
      /* ---- همگام‌سازی رسانه ---- */
      syncTick(y) {
        this.syncN = (this.syncN + 1) % 8;
        if (this.syncN == 0 && R.cur && R.cur.by == S.id && canCtl() && !quiet()) bc({ t: "msync", id: R.cur.id, u: R.cur.u || "", pos: posNow(), pl: plNow() });
        if (this.syncN == 4) this.eqApply();
      },
      syncRecv(d) {
        const y = R && R.yt;
        if (!y || !R.cur || R.cur.by == S.id) return;
        if ((d.id || "") != (R.cur.id || "") || (d.u || "") != (R.cur.u || "")) return;
        const pos = +d.pos;
        if (!(pos >= 0)) return;
        rem();
        R.ap = null;
        const cur = y.getCurrentTime ? y.getCurrentTime() : 0;
        if (d.pl && !R.pl) y.playVideo();
        else if (!d.pl && R.pl) y.pauseVideo();
        if (Math.abs(cur - pos) > 2) y.seekTo(pos, true);
      },
      snap(d) {
        if (d.pl == null) return;
        let n = 0;
        const iv = setInterval(() => {
          if (!R || ++n > 25) return clearInterval(iv);
          const y = R.yt;
          if (!y || !y.getDuration || !(y.getDuration() > 0) || !R.cur || (R.cur.id || "") != (d.id || "") || (R.cur.u || "") != (d.u || "")) return;
          clearInterval(iv);
          rem();
          if (!d.pl) y.pauseVideo();
        }, 300);
      },
      /* ---- اکولایزر (فقط صدای موسیقی/ویدئوی اتاق؛ میکروفون از این مسیر رد نمی‌شود) ---- */
      EQF: [60, 230, 910, 3600, 14e3],
      PRE: { normal: { b: 0, m: 0, t: 0, x: [0, 0, 0, 0, 0] }, bass: { b: 8, m: 0, t: 0, x: [6, 4, 0, 0, 0] }, vocal: { b: -2, m: 4, t: 2, x: [-2, -1, 3, 3, 0] }, classical: { b: 3, m: 0, t: 3, x: [3, 2, -1, 2, 3] }, rock: { b: 5, m: -2, t: 4, x: [5, 3, -2, 2, 4] }, pop: { b: -1, m: 3, t: 3, x: [-1, 2, 4, 2, -1] } },
      PN: { normal: "Normal", bass: "Bass Boost", vocal: "Vocal", classical: "Classical", rock: "Rock", pop: "Pop", custom: "Custom" },
      def() {
        return { b: 0, m: 0, t: 0, v: 100, x: [0, 0, 0, 0, 0], pre: "normal" };
      },
      mine() {
        if (!S.eqP) S.eqP = this.def();
        return S.eqP;
      },
      eff() {
        return R && R.eqRoom && R.eqRoom.on ? R.eqRoom.p : this.mine();
      },
      clampP(p) {
        const n = (v, a, b) => Math.max(a, Math.min(b, +v || 0));
        return { b: n(p.b, -12, 12), m: n(p.m, -12, 12), t: n(p.t, -12, 12), v: n(p.v == null ? 100 : p.v, 0, 200), x: [0, 1, 2, 3, 4].map((i) => n((p.x || [])[i], -12, 12)), pre: String(p.pre || "custom").slice(0, 12) };
      },
      eqBtn(k) {
        return k == "f" ? `<button onclick="RY.eqOpen()">اکولایزر</button>` : `<button class="pp" onclick="RY.eqOpen()">🎚</button>`;
      },
      eqAttach(el) {
        try {
          const c = audioCtx();
          if (!c) return;
          this.eqDetach();
          const s = c.createMediaElementSource(el);
          const f = (ty, fr, q) => {
            const n = c.createBiquadFilter();
            n.type = ty;
            n.frequency.value = fr;
            if (q) n.Q.value = q;
            return n;
          };
          const nodes = [f("lowshelf", 120), f("peaking", 1e3, 1), f("highshelf", 6e3), ...this.EQF.map((x) => f("peaking", x, 1.1))];
          const g = c.createGain();
          let prev = s;
          nodes.forEach((n) => {
            prev.connect(n);
            prev = n;
          });
          prev.connect(g);
          g.connect(c.destination);
          this.G = { c, s, nodes, g, el };
          this.eqApply();
        } catch (e) {
          if (R) R.eqNA = "err";
        }
      },
      eqDetach() {
        const G = this.G;
        if (!G) return;
        try {
          G.s.disconnect();
          G.nodes.forEach((n) => n.disconnect());
          G.g.disconnect();
        } catch (e) {
        }
        this.G = null;
      },
      eqApply() {
        if (!R) return;
        const p = this.eff(), G = this.G;
        if (G && G.el.isConnected) {
          const n = G.nodes;
          n[0].gain.value = p.b;
          n[1].gain.value = p.m;
          n[2].gain.value = p.t;
          p.x.forEach((v, i) => n[3 + i].gain.value = v);
          G.g.gain.value = p.v / 100;
        } else if (R.yt && R.yt.setVolume) {
          try {
            R.yt.setVolume(Math.min(100, p.v));
          } catch (e) {
          }
        } else if (R.yt && R.yt.el) {
          try {
            R.yt.el.volume = Math.min(1, p.v / 100);
          } catch (e) {
          }
        }
      },
      cap() {
        if (!R || !R.cur) return "هنوز موسیقی یا ویدئویی پخش نمی‌شود.";
        if (!R.cur.u) return "یوتیوب اجازه‌ی دسترسی به صدای خام را نمی‌دهد؛ برای یوتیوب فقط کنترل ولوم کار می‌کند.";
        if (R.eqNA == "cors") return "سرور این فایل اجازه‌ی پردازش صدا (CORS) نداده؛ فقط ولوم کار می‌کند.";
        if (!(this.G && this.G.el.isConnected)) return "پردازش صدا هنوز آماده نیست؛ چند ثانیه بعد دوباره باز کنید.";
        return "";
      },
      eqOpen() {
        const old = document.getElementById("ryEq");
        const pos = old ? 0 : 0;
        if (old) old.remove();
        const room = !!(R.eqRoom && R.eqRoom.on), adm = isAdm(), p = this.eff(), dis = room && !adm, cap = this.cap(), yt = !!(R.cur && !R.cur.u) || R.eqNA == "cors" || !(this.G && this.G.el.isConnected);
        const sl = (l, k, i, mn, mx, v, off) => `<div class="li"><span>${l}</span><input type="range" min="${mn}" max="${mx}" step="1" value="${v}" ${dis || off ? "disabled" : ""} oninput="RY.eqSet('${k}',${i},this.value)"></div>`;
        const pb = Object.keys(this.PN).map((k) => `<button class="btn ${p.pre == k ? "" : "g"}" ${dis ? "disabled" : ""} onclick="RY.eqPre('${k}')">${this.PN[k]}</button>`).join(" ");
        const m = dlg(
          `<p><b>اکولایزر</b></p>${cap ? `<p class="sub">${cap}</p>` : ""}
  <div class="li"><span>حالت سراسری اتاق</span>${adm ? `<div class="tg ${room ? "on" : ""}" onclick="RY.eqRoomToggle()"></div>` : `<span class="sub">${room ? "روشن" : "خاموش"}</span>`}</div>
  <p class="sub">${room ? adm ? "تنظیمات شما برای همه‌ی اعضا اعمال می‌شود" : "مدیر اتاق تنظیمات را تعیین کرده است (فقط مشاهده)" : "حالت شخصی: فقط روی صدایی که شما می‌شنوید اثر دارد"}</p>
  <div style="display:flex;flex-wrap:wrap;gap:6px">${pb}</div>
  ${sl("Bass", "b", 0, -12, 12, p.b, yt)}${sl("Mid", "m", 0, -12, 12, p.m, yt)}${sl("Treble", "t", 0, -12, 12, p.t, yt)}${sl("Volume", "v", 0, 0, 200, p.v, 0)}
  ${this.EQF.map((f, i) => sl((f >= 1e3 ? f / 1e3 + "k" : f) + " Hz", "x", i, -12, 12, p.x[i], yt)).join("")}`,
          [["بازنشانی", "", () => {
            RY2.eqPre("normal", 1);
            return false;
          }], ["ذخیره دلخواه", "", () => {
            RY2.eqSave();
            return false;
          }], ["بستن", "g"]]
        );
        m.id = "ryEq";
      },
      eqTarget() {
        const room = R.eqRoom && R.eqRoom.on;
        if (room) return isAdm() ? R.eqRoom.p : null;
        return this.mine();
      },
      eqSet(k, i, v) {
        const t = this.eqTarget();
        if (!t) return;
        v = +v;
        if (k == "x") t.x[i] = v;
        else t[k] = v;
        t.pre = "custom";
        this.eqApply();
        this.eqCommit();
      },
      eqCommit() {
        clearTimeout(this.sv);
        this.sv = setTimeout(() => {
          if (R && R.eqRoom && R.eqRoom.on && isAdm()) this.eqSend();
          else save();
        }, 200);
      },
      eqPre(n, rst) {
        const t = this.eqTarget();
        if (!t) return;
        let s = n == "custom" ? S.eqSaved : this.PRE[n];
        if (!s) return toast("هنوز تنظیم دلخواهی ذخیره نکرده‌اید");
        const v = rst ? 100 : t.v;
        Object.assign(t, this.clampP({ ...s, v, pre: n }));
        this.eqApply();
        this.eqCommit();
        this.eqOpen();
      },
      eqSave() {
        const t = this.eqTarget() || this.eff();
        S.eqSaved = JSON.parse(JSON.stringify(this.clampP(t)));
        save();
        toast("تنظیم دلخواه ذخیره شد (گزینه Custom)");
      },
      eqRoomToggle() {
        if (!isAdm()) return;
        if (!R.eqRoom) R.eqRoom = { on: false, p: this.clampP(this.mine()) };
        R.eqRoom.on = !R.eqRoom.on;
        this.eqApply();
        this.eqSend();
        this.eqOpen();
      },
      eqSend(to) {
        if (R && R.eqRoom) bc({ t: "eq", on: R.eqRoom.on, p: R.eqRoom.p }, to);
      },
      eqSnap(to) {
        if (R && R.eqRoom && R.eqRoom.on) this.eqSend(to);
      },
      eqRecv(d) {
        R.eqRoom = { on: !!d.on, p: this.clampP(d.p || {}) };
        this.eqApply();
        if (document.getElementById("ryEq")) this.eqOpen();
      }
    };
  }
  Object.defineProperty(globalThis, "RY", { configurable: true, get: () => RY2 });

  // src/app/19-background.ts
  var WL;
  async function keepAlive(on) {
    try {
      if (on) {
        if ("wakeLock" in navigator && !WL) {
          WL = await navigator.wakeLock.request("screen");
          WL.addEventListener("release", () => WL = null);
        }
        if (!window.SA) {
          const a = new Audio("data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==");
          a.loop = true;
          a.volume = 0.02;
          window.SA = a;
        }
        window.SA.play().catch(() => {
        });
        if ("mediaSession" in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: CONFIG.APP_NAME, artist: "در تماس" });
      } else {
        WL && WL.release();
        WL = null;
        window.SA && window.SA.pause();
      }
    } catch (e) {
    }
  }
  function __init18() {
    ;
    WL = null;
    document.addEventListener("visibilitychange", async () => {
      if (document.hidden || !R) return;
      keepAlive(1);
      if (R.lk && R.lk.state == "disconnected") await connectLK();
      else if (R.lk) {
        R.lk.startAudio().catch(() => {
        });
        if (R.mic && !R.micBusy && !R.lkMicPromise && !R.lk.localParticipant.isMicrophoneEnabled) R.lk.localParticipant.setMicrophoneEnabled(true).catch(() => {
        });
      }
    });
  }
  Object.defineProperty(globalThis, "WL", { configurable: true, get: () => WL, set: (v) => {
    WL = v;
  } });
  Object.defineProperty(globalThis, "keepAlive", { configurable: true, get: () => keepAlive, set: (v) => {
    keepAlive = v;
  } });

  // src/app/05-rooms.ts
  var COL;
  var SPK;
  var CK;
  var colOf;
  var R;
  var isAdm;
  var dq;
  function askCreate() {
    dlg("<p>آیا اتاق عمومی ایجاد شود؟</p>", [["لغو", "g"], ["تایید", "", () => {
      setTimeout(async () => {
        if (await RY2.gate()) enterRoom({ id: Math.random().toString(36).slice(2, 10), role: "owner", host: 1 });
      }, 0);
    }]]);
  }
  async function enterRoom(o) {
    if (TGID && !o.priv) {
      if (!S.firstTg) S.firstTg = TGID;
      const base = S.id.split("_")[0];
      S.id = S.firstTg === TGID ? base : base + "_" + TGID;
      save();
      syncProfile();
    }
    R = { ...o, M: /* @__PURE__ */ new Map(), mic: false, hand: false, chatOff: false, mem: false, ns: true, hp: false, cam: false, cur: null, yt: null, msgs: [], msgSending: false, kind: "", lk: null, tr: null, life: 7e3, pq: [], reply: null, mt: 0 };
    R.M.set(S.id, { id: S.id, name: S.name, photo: S.photo, role: o.role, hand: false, muted: true, me: 1, q: "unknown" });
    if (!o.priv) {
      log((o.role == "owner" ? "ایجاد" : "ورود به") + " اتاق " + o.id);
      S.rooms.history = [{ id: o.id, name: "اتاق " + o.id, date: (/* @__PURE__ */ new Date()).toLocaleString(LOC()), ts: Date.now() }, ...S.rooms.history.filter((x) => x.id != o.id)].slice(0, 20);
      save();
    }
    drawRoom();
    keepAlive(1);
    R.mt = setInterval(purge, 500);
    if (curTh() == "white") $("#room").classList.add("day");
    if (CONFIG.LIVEKIT_URL) connectLK();
  }
  function drawRoom() {
    const r = $("#room");
    r.hidden = false;
    r.innerHTML = `<div id="mem"></div>
 <div id="sb"><div id="gb" hidden></div><div class="top"><button class="mg" onclick="doSearch()"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg></button><input id="q" placeholder="جستجو..." onkeydown="if(event.key=='Enter')doSearch()"><div class="mt"><button id="s1" class="srcb ${(R.src || "yt") == "yt" ? "on" : ""}" onclick="srcSet('yt')" aria-label="یوتیوب">${SIY}</button><button id="s2" class="srcb ${R.src == "ap" ? "on" : ""}" onclick="srcSet('ap')" aria-label="آپارات">${SIA}</button></div><button class="lkb" onclick="linkDlg()" aria-label="افزودن لینک">${LKI}</button></div><div id="mx"></div><div id="pq"></div></div>
 <div id="cams"></div>
 <div id="msgs"></div>
 <button class="ctl" id="bs" onclick="sheet()">${I.menu}</button>
 <button class="ctl" id="bk" onclick="camAsk()">${I.cam}</button>
 <button class="ctl" id="bd" hidden onclick="rollDice()">${I.dice}</button><div id="dz"></div>
 <button class="ctl" id="bc" onclick="chat(1)">${I.chat}</button>
 <button class="ctl" id="bx" onclick="leave()">${I.out}</button>
 <button class="ctl off" id="bm" onclick="mic()">${I.mic}</button>
 <button class="ctl" id="bh" onclick="hand()">${I.hand}</button>
 <div id="rp" hidden></div><div id="cb" hidden><button id="cbtn" type="button" class="dn" aria-label="بستن چت" onpointerdown="event.preventDefault()" onclick="cbtn()">${I.chatClose}</button><input id="ci" maxlength="500" placeholder="پیام..." oninput="cbi()" onkeydown="if(event.key=='Enter'){event.preventDefault();sendMsg()}"></div>`;
    drawMem();
    paintQ();
  }
  function me() {
    return R.M.get(S.id);
  }
  function drawMem() {
    if (dq) return;
    dq = requestAnimationFrame(() => {
      dq = 0;
      if (R) _drawMem();
    });
  }
  function _drawMem() {
    $("#mem").innerHTML = [...R.M.values()].map((p) => `<div class="chip${R.spk && R.spk.has(p.id) ? " sp" : ""}" data-id="${p.id}">${p.hand ? '<span class="handmark" aria-label="دست بلند کرده">✋</span>' : ""}<div class="avw">${avh(p.name, p.photo)}${p.role == "owner" ? '<span class="bdg o sm">' + CK + "</span>" : p.role == "admin" ? '<span class="bdg sm">' + CK + "</span>" : ""}</div><div class="nm"><b>${esc(p.name)}</b><span class="nd xs ${qc(p)}"></span><span class="ic${p.muted ? "" : " h0"}">${SPK}</span></div></div>`).join("");
    const nq = $("#nq");
    if (nq) {
      const mq = R.M.get(S.id);
      nq.className = "nd " + (mq ? qc(mq) : "n");
    }
    const c = isAdm() || R.mem;
    $("#sb .top").style.display = c && !R.q ? "flex" : "none";
    $("#sb").style.display = c || R.cur || R.q ? "flex" : "none";
  }
  function leave() {
    // Compact Telegram-style action rows, centered in the available viewport.
    if (isAdm()) dlg('<p class="tgx royal-exit-title">خروج از اتاق</p>', [["بستن برای خودم", "g", () => exit()], ["بستن برای همه", "r", () => {
      bc({ t: "end" });
      exit();
    }], ["لغو", "g"]]);
    else dlg('<p class="tgx royal-exit-title">خروج از اتاق</p>', [["بستن برای خودم", "g", () => exit()], ["لغو", "g"]]);
  }
  function exit() {
    RY2.stop();
    keepAlive(0);
    clearInterval(R.tm);
    clearInterval(R.mt);
    clearInterval(R.nt);
    try {
      R.yt && R.yt.destroy();
    } catch (e) {
    }
    if (R.stream) {
      R.stream.getTracks().forEach((t) => t.stop());
      R.stream = null;
    }
    if (R.lk) R.lk.disconnect();
    const r = $("#room");
    r.hidden = true;
    r.innerHTML = "";
    r.className = "";
    R = null;
    pubView();
  }
  function __init19() {
    ;
    COL = ["#ff7a8a", "#ffb347", "#6ee7a8", "#6cc4ff", "#c39bff", "#ff8fd8"];
    ;
    SPK = '<svg class="spk" viewBox="0 0 24 24"><path d="M3 9.5h3.2L11 5.5v13l-4.8-4H3z"/><path d="M14.5 9.2a4 4 0 010 5.6M17.2 6.6a8 8 0 010 10.8"/><path d="M4 4l16 16" stroke="#ff5468"/></svg>';
    ;
    CK = '<svg viewBox="0 0 12 12"><path d="M2.5 6.5l2.4 2.4 4.6-5"/></svg>';
    ;
    colOf = (s) => COL[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % COL.length];
    ;
    R = null;
    ;
    isAdm = () => ["owner", "admin"].includes(me().role);
    ;
    dq = 0;
  }
  Object.defineProperty(globalThis, "askCreate", { configurable: true, get: () => askCreate, set: (v) => {
    askCreate = v;
  } });
  Object.defineProperty(globalThis, "COL", { configurable: true, get: () => COL });
  Object.defineProperty(globalThis, "SPK", { configurable: true, get: () => SPK });
  Object.defineProperty(globalThis, "CK", { configurable: true, get: () => CK });
  Object.defineProperty(globalThis, "colOf", { configurable: true, get: () => colOf });
  Object.defineProperty(globalThis, "R", { configurable: true, get: () => R, set: (v) => {
    R = v;
  } });
  Object.defineProperty(globalThis, "enterRoom", { configurable: true, get: () => enterRoom, set: (v) => {
    enterRoom = v;
  } });
  Object.defineProperty(globalThis, "drawRoom", { configurable: true, get: () => drawRoom, set: (v) => {
    drawRoom = v;
  } });
  Object.defineProperty(globalThis, "me", { configurable: true, get: () => me, set: (v) => {
    me = v;
  } });
  Object.defineProperty(globalThis, "isAdm", { configurable: true, get: () => isAdm });
  Object.defineProperty(globalThis, "dq", { configurable: true, get: () => dq, set: (v) => {
    dq = v;
  } });
  Object.defineProperty(globalThis, "drawMem", { configurable: true, get: () => drawMem, set: (v) => {
    drawMem = v;
  } });
  Object.defineProperty(globalThis, "_drawMem", { configurable: true, get: () => _drawMem, set: (v) => {
    _drawMem = v;
  } });
  Object.defineProperty(globalThis, "leave", { configurable: true, get: () => leave, set: (v) => {
    leave = v;
  } });
  Object.defineProperty(globalThis, "exit", { configurable: true, get: () => exit, set: (v) => {
    exit = v;
  } });

  // src/app/14-profile.ts
  var FPQ;
  var FPD;
  var FPT;
  var defName;
  function qc(p) {
    if (p.me && !navigator.onLine) return "r";
    const q = p.q;
    return q == "excellent" || q == "good" ? "g" : q == "poor" ? "y" : q == "lost" ? "r" : "n";
  }
  function wantProf(id) {
    if (!R || !id || id == S.id || FPD.has(id) || !/^[\w-]{1,64}$/.test(id)) return;
    FPQ.add(id);
    clearTimeout(FPT);
    FPT = setTimeout(fetchProfs, 350);
  }
  async function fetchProfs() {
    if (!R) return;
    const all = [...FPQ], ids = all.slice(0, 40);
    FPQ = new Set(all.slice(40));
    if (!ids.length) return;
    ids.forEach((i) => FPD.add(i));
    try {
      const r = await sb(`vc_profiles?id=in.(${ids.join(",")})&select=id,name,photo`);
      if (R && r) {
        r.forEach((x) => {
          const m = R.M.get(x.id);
          if (m && !m.me && !m.photo && okPh(x.photo)) m.photo = x.photo;
        });
        drawMem();
      }
    } catch (e) {
      ids.forEach((i) => FPD.delete(i));
    }
    if (FPQ.size) FPT = setTimeout(fetchProfs, 350);
  }
  function imgThumb(url) {
    return new Promise((ok, no) => {
      const i = new Image();
      i.crossOrigin = "anonymous";
      i.onload = () => {
        try {
          const c = document.createElement("canvas");
          c.width = c.height = 256;
          const x = c.getContext("2d"), s = Math.min(i.width, i.height);
          x.drawImage(i, (i.width - s) / 2, (i.height - s) / 2, s, s, 0, 0, 256, 256);
          ok(c.toDataURL("image/jpeg", 0.8));
        } catch (e) {
          no(e);
        }
      };
      i.onerror = no;
      i.src = url;
      setTimeout(() => no(new Error("timeout")), 8e3);
    });
  }
  async function tgProfile(u) {
    let ch = 0;
    const full = [u.first_name, u.last_name].filter(Boolean).join(" ").trim().slice(0, 30);
    if (full && S.name !== full && !S.nameSet) {
      S.name = full;
      S.nameTg = 1;
      ch = 1;
    }
    if (okPh(u.photo_url) && !S.photoSet && S.photoSrc !== u.photo_url) {
      let d;
      try {
        d = await imgThumb(u.photo_url);
      } catch (e) {
        d = u.photo_url;
      }
      S.photo = d;
      S.photoTg = 1;
      S.photoSrc = u.photo_url;
      ch = 1;
    }
    if (ch) {
      save();
      syncProfile();
      if (S.tab == "set" && !R) setView();
    }
  }
  function __init20() {
    window.addEventListener("online", () => {
      if (R) drawMem();
    });
    window.addEventListener("offline", () => {
      if (R) drawMem();
    });
    ;
    FPQ = /* @__PURE__ */ new Set();
    ;
    FPD = /* @__PURE__ */ new Set();
    ;
    FPT = 0;
    ;
    defName = (n) => /^کاربر \S{1,8}$/.test(n || "") || n == "بازیکن ویسکال";
  }
  Object.defineProperty(globalThis, "qc", { configurable: true, get: () => qc, set: (v) => {
    qc = v;
  } });
  Object.defineProperty(globalThis, "FPQ", { configurable: true, get: () => FPQ, set: (v) => {
    FPQ = v;
  } });
  Object.defineProperty(globalThis, "FPD", { configurable: true, get: () => FPD, set: (v) => {
    FPD = v;
  } });
  Object.defineProperty(globalThis, "FPT", { configurable: true, get: () => FPT, set: (v) => {
    FPT = v;
  } });
  Object.defineProperty(globalThis, "wantProf", { configurable: true, get: () => wantProf, set: (v) => {
    wantProf = v;
  } });
  Object.defineProperty(globalThis, "fetchProfs", { configurable: true, get: () => fetchProfs, set: (v) => {
    fetchProfs = v;
  } });
  Object.defineProperty(globalThis, "defName", { configurable: true, get: () => defName });
  Object.defineProperty(globalThis, "imgThumb", { configurable: true, get: () => imgThumb, set: (v) => {
    imgThumb = v;
  } });
  Object.defineProperty(globalThis, "tgProfile", { configurable: true, get: () => tgProfile, set: (v) => {
    tgProfile = v;
  } });

  // src/app/12-themes-queue.ts
  var TGU;
  var TGID;
  var TGREADY;
  var TGHASH;
  var isOwner;
  var THEME_LOCKED;
  var canTheme;
  var curTh;
  var themeUids;
  var qCtl;
  var qOk;
  var BB;
  function applyTh() {
    const th = curTh();
    document.documentElement.dataset.th = th;
    try {
      const W = window.Telegram && Telegram.WebApp;
      if (W) {
        const c = th == "white" ? "#f4f8ff" : "#000000";
        W.setHeaderColor && W.setHeaderColor(c);
        W.setBackgroundColor && W.setBackgroundColor(c);
      }
    } catch (e) {
    }
    mafiaTheme();
  }
  function thHtml() {
    const c = curTh();
    return `<h2 style="margin-top:20px">تم‌ها</h2><div class="ths">${[["white", "سفید"], ["dark", "تاریک"], ["gold", "طلایی"], ["cosmos", "فضایی"], ["rainbow", "هفت‌رنگ"]].map(([k, l]) => {
      const v = k == "dark" ? "" : k;
      return `<button class="thb ${c == v ? "on" : ""}" onclick="setTh('${k}')"><i class="th ${v || "dk"}"></i><span>${l}${v && !canTheme(v) ? " (قفل)" : ""}</span></button>`;
    }).join("")}</div>${typeof cosUI == "function" && c == "cosmos" ? cosUI() : ""}`;
  }
  function setTh(k) {
    const v = k == "dark" ? "" : k;
    if (v && !canTheme(v)) return askTheme(v);
    S.theme = v && curTh() == v && v != "white" ? "white" : v;
    save();
    applyTh();
    const w = $("#thw");
    if (w) w.innerHTML = thHtml();
    if (R) {
      $("#room").classList.toggle("day", curTh() == "white");
      reSheet();
    }
  }
  async function askTheme(k) {
    try {
      await sb("vc_themes", jb({ uid: TGID ? "tg" + TGID : S.id, name: S.name, theme: k }));
      toast("درخواست بازگشایی تم برای مالک ارسال شد");
    } catch (e) {
      toast(e.code == 409 ? "قبلاً درخواست داده‌اید؛ منتظر تأیید مالک باشید" : e.message);
    }
  }
  async function loadThemes() {
    if (!TGREADY) return;
    try {
      const ids = themeUids().filter((i) => /^[\w-]{1,64}$/.test(i));
      const g = await sb(`vc_themes?uid=in.(${ids.join(",")})&status=eq.approved`);
      S.grants = [...new Set(g.map((x) => x.theme))];
      if (S.theme && !canTheme(S.theme)) S.theme = "white";
      save();
      applyTh();
      const w = $("#thw");
      if (w) w.innerHTML = thHtml();
    } catch (e) {
    }
  }
  async function loadOwner() {
    const w = $("#ownr");
    if (!w || !isOwner()) return;
    try {
      const r = await sb("vc_themes?status=eq.pending&order=created.desc");
      w.innerHTML = `<h2 style="margin-top:20px">درخواست‌های تم</h2>${r.length ? r.map((x) => `<div class="card"><div class="grow"><b>${esc(x.name || "")}</b><div class="sub">${esc(x.uid)} · ${esc(x.theme)}</div></div><button class="btn" onclick="thAns(${x.id},1)">تایید</button><button class="btn g" onclick="thAns(${x.id},0)">رد</button></div>`).join("") : '<div class="empty">درخواستی نیست.</div>'}`;
    } catch (e) {
      w.innerHTML = `<div class="empty">${esc(e.message)}</div>`;
    }
  }
  async function thAns(id, ok) {
    try {
      await sb(`vc_themes?id=eq.${id}`, { method: "PATCH", body: JSON.stringify({ status: ok ? "approved" : "denied" }) });
      loadOwner();
    } catch (e) {
      toast(e.message);
    }
  }
  function renameApp() {
    dlg(`<p>نام برنامه</p><input id="an" value="${esc(appName())}" maxlength="24">`, [["تایید", "", () => {
      const v = $("#an").value.trim();
      if (!v) return false;
      S.app = v;
      save();
      document.title = v;
      render();
    }], ["لغو", "g"]]);
  }
  function qPanel() {
    if (R.qpick) return `<div class="qh"><b>نوع بازی</b><button class="back" onclick="R.qpick=0;reSheet()">&gt;</button></div><p class="sub" style="margin:10px 0">تاس: گرداننده می‌تواند به نفر فعلی اجازه تاس‌انداختن بدهد.</p><div class="row2"><button class="btn g" onclick="qGo('normal')">عادی</button><button class="btn" onclick="qGo('dice')">تاس</button></div>`;
    const a = [...R.M.values()];
    return `<div class="qh"><b>صف بازی</b><button class="back" onclick="R.sp='';reSheet()">&gt;</button></div>
 <div class="qbar">${a.map((p) => {
      const i = R.qsel.indexOf(p.id);
      return `<div class="qi">${i >= 0 ? `<span class="qn">${(i + 1).toLocaleString(LOC())}</span>` : ""}${avh(p.name, p.photo)}<span class="qname">${esc(p.name)}</span><button onclick="qTog('${p.id}')">${i >= 0 ? "حذف" : "افزودن"}</button></div>`;
    }).join("")}</div>
 <div class="row2"><button class="btn g" onclick="qCancel()">لغو</button><button class="btn" onclick="qStart()">شروع</button></div>`;
  }
  function qOpen() {
    if (R.q && !qCtl()) return toast("فقط سازنده بازی می‌تواند ویرایش کند");
    R.sp = "q";
    R.qpick = 0;
    R.qsel = R.q ? R.q.order.filter((id) => R.M.has(id)) : [];
    const o = $(".sheet");
    if (o) o.remove();
    sheet();
  }
  function qTog(id) {
    const i = R.qsel.indexOf(id);
    if (i >= 0) R.qsel.splice(i, 1);
    else R.qsel.push(id);
    reSheet();
  }
  function qCancel() {
    R.qsel = [];
    R.sp = "";
    R.qpick = 0;
    reSheet();
  }
  function qStart() {
    if (!R.qsel.length) return toast("حداقل یک نفر را اضافه کن");
    if (R.q) return qGo(R.q.mode);
    R.qpick = 1;
    reSheet();
  }
  function qGo(mode) {
    const prev = R.q && R.q.order[R.q.cur], names = {};
    R.qsel.forEach((id) => {
      const m = R.M.get(id);
      names[id] = m ? m.name : id;
    });
    R.q = { order: R.qsel.slice(), cur: Math.max(0, R.qsel.indexOf(prev)), names, mode, by: R.q && R.q.by || S.id, allow: null };
    R.sp = "";
    R.qpick = 0;
    const o = $(".sheet");
    if (o) o.remove();
    qRender();
    bc({ t: "q", q: R.q });
  }
  function qStep(d) {
    if (!qCtl()) return;
    const n = R.q.order.length;
    R.q.cur = (R.q.cur + d + n) % n;
    R.q.allow = null;
    qRender();
    bc({ t: "q", q: R.q });
  }
  function qAllow() {
    if (!qCtl()) return;
    R.q.allow = R.q.order[R.q.cur];
    qRender();
    bc({ t: "q", q: R.q });
  }
  function qEnd() {
    if (!qCtl()) return;
    R.q = null;
    qRender();
    bc({ t: "qend" });
  }
  function qRender() {
    const g = $("#gb"), sb2 = $("#sb"), bd = $("#bd");
    if (!g) return;
    const on = !!R.q && R.q.mode == "dice";
    bd.hidden = !on;
    if (!R.q) {
      g.hidden = true;
      sb2.classList.remove("game");
      const z = $("#dz");
      if (z) z.classList.remove("show");
      drawMem();
      return;
    }
    const c = qCtl(), id = R.q.order[R.q.cur], m = R.M.get(id), al = R.q.allow == id;
    const bub = on ? c && !al ? `<button class="bb" onclick="qAllow()">${BB}</button>` : al ? `<span class="bb ok">${BB}</span>` : "" : "";
    g.hidden = false;
    sb2.classList.add("game");
    g.innerHTML = `${c ? '<button onclick="qStep(-1)">قبلی</button><button onclick="qStep(1)">بعدی</button>' : ""}<div class="gn"><span class="gnt">${(R.q.cur + 1).toLocaleString(LOC())}. ${esc(m ? m.name : R.q.names[id] || "—")}</span>${bub}</div>${c ? '<button onclick="qOpen()">+</button><button onclick="qEnd()">پایان</button>' : ""}`;
    bd.classList.toggle("act", on && (c || R.q.allow == S.id));
    drawMem();
  }
  function __init21() {
    ;
    TGU = "";
    ;
    TGID = "";
    ;
    TGREADY = 0;
    ;
    TGHASH = (() => {
      try {
        return new URLSearchParams(location.hash.slice(1)).get("tgWebAppData") || "";
      } catch (e) {
        return "";
      }
    })();
    ;
    isOwner = () => CONFIG.OWNER_ID && S.id == CONFIG.OWNER_ID || !!TGU && TGU.toLowerCase() == CONFIG.OWNER_TG.toLowerCase();
    (function() {
      const s = document.createElement("script");
      s.src = "https://telegram.org/js/telegram-web-app.js";
      s.onload = () => {
        try {
          const u = Telegram.WebApp.initDataUnsafe.user;
          TGU = u && u.username || "";
          if (u && u.id) TGID = String(u.id);
          if (u) tgProfile(u);
          const W = Telegram.WebApp;
          if (W.ready) W.ready();
          if (W.expand) W.expand();
          const sp = W.initDataUnsafe && W.initDataUnsafe.start_param;
          if (sp && /^room-[\w-]+$/.test(sp)) joinPrompt(sp.slice(5));
          if (!W.initData && CONFIG.TG_LINK && CONFIG.OPEN_IN_TG) {
            const h = location.hash.match(/^#(room-[\w-]+)$/);
            location.replace(CONFIG.TG_LINK + (CONFIG.TG_LINK.includes("?") ? "&" : "?") + (h ? "startapp=" + h[1] : ""));
          }
          TGREADY = 1;
          loadThemes();
          if (S.tab == "set" && !R) setView();
        } catch (e) {
          TGREADY = 1;
          loadThemes();
        }
      };
      s.onerror = () => {
        TGREADY = 1;
        loadThemes();
      };
      document.head.append(s);
    })();
    ;
    THEME_LOCKED = ["cosmos"];
    ;
    canTheme = (k) => !THEME_LOCKED.includes(k) || isOwner() || (S.grants || []).includes(k);
    ;
    curTh = () => S.theme === void 0 || S.theme === null || S.theme == "pink" ? "white" : THEME_LOCKED.includes(S.theme) && !isOwner() && !(S.grants || []).includes(S.theme) ? "white" : S.theme;
    ;
    themeUids = () => [...new Set([TGID ? "tg" + TGID : "", S.id, S.legacyId].filter(Boolean))];
    ;
    qCtl = () => !!R.q && (S.id == R.q.by || me().role == "owner");
    ;
    qOk = (p) => !R.q || p.identity == R.q.by || (R.M.get(p.identity) || {}).role == "owner" || mdOf(p).role == "owner";
    ;
    BB = '<svg viewBox="0 0 24 24"><g transform="translate(24 0) scale(-1 1)"><path d="M3 5h18v11H10l-4 4v-4H3z" fill="none" stroke="#cfcfcf" stroke-width="1.8" stroke-linejoin="round"/></g><path d="M8 10.5l2.8 2.8 5-5.6" fill="none" stroke="#2ee66b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  Object.defineProperty(globalThis, "TGU", { configurable: true, get: () => TGU, set: (v) => {
    TGU = v;
  } });
  Object.defineProperty(globalThis, "TGID", { configurable: true, get: () => TGID, set: (v) => {
    TGID = v;
  } });
  Object.defineProperty(globalThis, "TGREADY", { configurable: true, get: () => TGREADY, set: (v) => {
    TGREADY = v;
  } });
  Object.defineProperty(globalThis, "TGHASH", { configurable: true, get: () => TGHASH });
  Object.defineProperty(globalThis, "isOwner", { configurable: true, get: () => isOwner });
  Object.defineProperty(globalThis, "THEME_LOCKED", { configurable: true, get: () => THEME_LOCKED });
  Object.defineProperty(globalThis, "canTheme", { configurable: true, get: () => canTheme });
  Object.defineProperty(globalThis, "curTh", { configurable: true, get: () => curTh });
  Object.defineProperty(globalThis, "applyTh", { configurable: true, get: () => applyTh, set: (v) => {
    applyTh = v;
  } });
  Object.defineProperty(globalThis, "thHtml", { configurable: true, get: () => thHtml, set: (v) => {
    thHtml = v;
  } });
  Object.defineProperty(globalThis, "setTh", { configurable: true, get: () => setTh, set: (v) => {
    setTh = v;
  } });
  Object.defineProperty(globalThis, "askTheme", { configurable: true, get: () => askTheme, set: (v) => {
    askTheme = v;
  } });
  Object.defineProperty(globalThis, "themeUids", { configurable: true, get: () => themeUids });
  Object.defineProperty(globalThis, "loadThemes", { configurable: true, get: () => loadThemes, set: (v) => {
    loadThemes = v;
  } });
  Object.defineProperty(globalThis, "loadOwner", { configurable: true, get: () => loadOwner, set: (v) => {
    loadOwner = v;
  } });
  Object.defineProperty(globalThis, "thAns", { configurable: true, get: () => thAns, set: (v) => {
    thAns = v;
  } });
  Object.defineProperty(globalThis, "renameApp", { configurable: true, get: () => renameApp, set: (v) => {
    renameApp = v;
  } });
  Object.defineProperty(globalThis, "qCtl", { configurable: true, get: () => qCtl });
  Object.defineProperty(globalThis, "qOk", { configurable: true, get: () => qOk });
  Object.defineProperty(globalThis, "BB", { configurable: true, get: () => BB });
  Object.defineProperty(globalThis, "qPanel", { configurable: true, get: () => qPanel, set: (v) => {
    qPanel = v;
  } });
  Object.defineProperty(globalThis, "qOpen", { configurable: true, get: () => qOpen, set: (v) => {
    qOpen = v;
  } });
  Object.defineProperty(globalThis, "qTog", { configurable: true, get: () => qTog, set: (v) => {
    qTog = v;
  } });
  Object.defineProperty(globalThis, "qCancel", { configurable: true, get: () => qCancel, set: (v) => {
    qCancel = v;
  } });
  Object.defineProperty(globalThis, "qStart", { configurable: true, get: () => qStart, set: (v) => {
    qStart = v;
  } });
  Object.defineProperty(globalThis, "qGo", { configurable: true, get: () => qGo, set: (v) => {
    qGo = v;
  } });
  Object.defineProperty(globalThis, "qStep", { configurable: true, get: () => qStep, set: (v) => {
    qStep = v;
  } });
  Object.defineProperty(globalThis, "qAllow", { configurable: true, get: () => qAllow, set: (v) => {
    qAllow = v;
  } });
  Object.defineProperty(globalThis, "qEnd", { configurable: true, get: () => qEnd, set: (v) => {
    qEnd = v;
  } });
  Object.defineProperty(globalThis, "qRender", { configurable: true, get: () => qRender, set: (v) => {
    qRender = v;
  } });

  // src/app/16-i18n.ts
  var LANGS;
  var LCI;
  var LOC;
  var NRM;
  var DICT;
  var PATS;
  var ST;
  var FAR;
  var AT;
  var SKIP;
  var I18O;
  function langRow() {
    return `<div class="li"><span>زبان</span><select class="lgs" onchange="setLang(this.value)">${Object.entries(LANGS).map(([k, v]) => `<option value="${k}" ${(S.lang || "fa") == k ? "selected" : ""}>${v[0]}</option>`).join("")}</select></div>`;
  }
  function mafiaTheme() {
    try {
      const f = document.getElementById("gnGameFrame");
      if (f && f.dataset.loaded && f.contentWindow) f.contentWindow.postMessage({ type: "vc-theme", theme: curTh() == "dark" ? "" : curTh(), dark: curTh() != "white", lang: S.lang || "fa" }, MAFIA_ORIGIN);
    } catch (e) {
    }
  }
  function trStr(s) {
    const L = LCI[S.lang];
    if (!L) return null;
    const n = NRM(s);
    if (!n) return null;
    const d = DICT.get(n);
    if (d) return d[L - 1];
    for (const p of PATS) {
      const m = n.match(p[0]);
      if (m) return p[L].replace(/\{(t?)(\d)\}/g, (x, t, i) => t ? trStr(m[i]) || m[i] : m[i]);
    }
    if (n.includes(". ")) {
      let hit = 0;
      const out = n.split(/(?<=\.)\s+/).map((x) => {
        const r = trStr(x);
        if (r !== null) {
          hit = 1;
          return r;
        }
        return x;
      });
      if (hit) return out.join(" ");
    }
    return null;
  }
  function trNode(n) {
    const v = n.nodeValue, s = ST.get(n);
    let base = v;
    if (s && v === s.t) {
      if (s.l === S.lang) return;
      base = s.o;
    }
    let out = base;
    if (S.lang != "fa" && FAR.test(base)) {
      const r = trStr(base);
      if (r !== null) {
        const m = base.match(/^(\s*)[\s\S]*?(\s*)$/);
        out = m[1] + r + m[2];
      }
    }
    ST.set(n, { o: base, t: out, l: S.lang });
    if (out !== v) n.nodeValue = out;
  }
  function trAttrs(el) {
    if (!el.hasAttribute) return;
    for (const a of AT) {
      if (!el.hasAttribute(a)) continue;
      const v = el.getAttribute(a), k = "__o_" + a, o = el[k];
      let base = v;
      if (o && v === o.t) {
        if (o.l === S.lang) continue;
        base = o.o;
      }
      let out = base;
      if (S.lang != "fa" && FAR.test(base)) {
        const r = trStr(base);
        if (r !== null) out = r;
      }
      el[k] = { o: base, t: out, l: S.lang };
      if (out !== v) el.setAttribute(a, out);
    }
  }
  function trTree(root) {
    if (root.nodeType == 3) {
      if (!SKIP.test(root.parentNode ? root.parentNode.nodeName : "")) trNode(root);
      return;
    }
    if (root.nodeType != 1 || SKIP.test(root.nodeName)) return;
    trAttrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let n;
    while (n = w.nextNode()) {
      if (n.nodeType == 3) {
        if (!SKIP.test(n.parentNode.nodeName)) trNode(n);
      } else if (!SKIP.test(n.nodeName)) trAttrs(n);
    }
  }
  function i18nOn() {
    if (I18O) return;
    I18O = new MutationObserver((ms) => {
      for (const m of ms) {
        if (m.type == "characterData") trTree(m.target);
        else m.addedNodes.forEach(trTree);
      }
    });
    I18O.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  function applyLangAttrs() {
    const c = LANGS[S.lang] ? S.lang : "fa";
    document.documentElement.lang = c;
    document.documentElement.dir = LANGS[c][1];
  }
  function setLang(c) {
    if (!LANGS[c]) c = "fa";
    S.lang = c;
    save();
    applyLangAttrs();
    if (c != "fa") i18nOn();
    if (!R) render();
    trTree(document.body);
    if (c == "fa" && I18O) {
      I18O.disconnect();
      I18O = null;
    }
    mafiaTheme();
  }
  function initI18n() {
    applyLangAttrs();
    if (S.lang && S.lang != "fa" && LANGS[S.lang]) {
      i18nOn();
      trTree(document.body);
    }
  }
  function __init22() {
    ;
    LANGS = { fa: ["فارسی", "rtl", "fa-IR"], en: ["English", "ltr", "en-US"], de: ["Deutsch", "ltr", "de-DE"], ar: ["العربية", "rtl", "ar-EG"], ja: ["日本語", "ltr", "ja-JP"] };
    ;
    LCI = { en: 1, de: 2, ar: 3, ja: 4 };
    ;
    LOC = () => (LANGS[S.lang] || LANGS.fa)[2];
    ;
    NRM = (s) => String(s).replace(/[\u200c\u200e\u200f]/g, "").replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/\s+/g, " ").trim();
    ;
    DICT = /* @__PURE__ */ new Map();
    [
      ["اتاق عمومی", "Public rooms", "Öffentliche Räume", "الغرف العامة", "公開ルーム"],
      ["اتاق خصوصی", "Private rooms", "Private Räume", "الغرف الخاصة", "プライベート"],
      ["گیم‌نت", "Game Net", "Game-Net", "ألعاب نت", "ゲームネット"],
      ["تنظیمات", "Settings", "Einstellungen", "الإعدادات", "設定"],
      ["ایجاد اتاق", "Create room", "Raum erstellen", "إنشاء غرفة", "ルーム作成"],
      ["مافیا رویال", "Mafia Royale", "Mafia Royale", "مافيا رويال", "マフィア・ロイヤル"],
      ["بازی گروهی پر از نقش‌های مخفی، شب و روز، رأی‌گیری، صدا و چت.", "A group game full of hidden roles, night and day, voting, voice and chat.", "Ein Gruppenspiel voller geheimer Rollen, Tag und Nacht, Abstimmungen, Sprache und Chat.", "لعبة جماعية مليئة بالأدوار السرية والليل والنهار والتصويت والصوت والدردشة.", "秘密の役職、夜と昼、投票、ボイスとチャットが楽しめるグループゲーム。"],
      ["۲۱ نقش", "21 roles", "21 Rollen", "21 دورًا", "21の役職"],
      ["صدا و چت", "Voice & chat", "Sprache & Chat", "صوت ودردشة", "ボイス＆チャット"],
      ["بدون ثبت‌نام مجدد", "No sign-up again", "Keine erneute Anmeldung", "دون تسجيل جديد", "再登録なし"],
      ["شروع بازی", "Start game", "Spiel starten", "ابدأ اللعبة", "ゲーム開始"],
      ["تصویر مافیا رویال", "Mafia Royale image", "Mafia-Royale-Bild", "صورة مافيا رويال", "マフィア・ロイヤルの画像"],
      ["ورود مشترک هنوز آماده نیست؛ تنظیمات احراز هویت سرور باید فعال شود.", "Shared sign-in isn't ready yet; server authentication settings must be enabled.", "Die gemeinsame Anmeldung ist noch nicht bereit; die Server-Authentifizierung muss aktiviert werden.", "تسجيل الدخول المشترك غير جاهز بعد؛ يجب تفعيل إعدادات المصادقة في الخادم.", "共通ログインはまだ準備できていません。サーバーの認証設定を有効にしてください。"],
      ["بخش بازی آماده اتصال نهایی سرور است", "The game section is ready for the final server connection", "Der Spielbereich ist bereit für die finale Serververbindung", "قسم اللعبة جاهز للاتصال النهائي بالخادم", "ゲームは最終的なサーバー接続の準備ができています"],
      ["ورود", "Join", "Beitreten", "دخول", "入室"],
      ["اتاق‌هایی که دعوت شده‌اید", "Rooms you're invited to", "Räume, zu denen du eingeladen wurdest", "الغرف التي تمت دعوتك إليها", "招待されたルーム"],
      ["دعوتی ندارید.", "You have no invitations.", "Du hast keine Einladungen.", "لا توجد دعوات.", "招待はありません。"],
      ["تاریخچه اتاق‌ها", "Room history", "Raumverlauf", "سجل الغرف", "ルーム履歴"],
      ["هنوز در اتاقی نبوده‌اید.", "You haven't been in any room yet.", "Du warst noch in keinem Raum.", "لم تدخل أي غرفة بعد.", "まだどのルームにも入っていません。"],
      ["آیدی شما:", "Your ID:", "Deine ID:", "معرّفك:", "あなたのID："],
      ["کپی", "Copy", "Kopieren", "نسخ", "コピー"],
      ["کپی شد", "Copied", "Kopiert", "تم النسخ", "コピーしました"],
      ["آیدی کاربر", "User ID", "Nutzer-ID", "معرّف المستخدم", "ユーザーID"],
      ["درخواست", "Request", "Anfrage", "طلب", "リクエスト"],
      ["درخواست‌های دریافتی", "Received requests", "Erhaltene Anfragen", "الطلبات الواردة", "受信リクエスト"],
      ["درخواست‌های داده‌شده", "Sent requests", "Gesendete Anfragen", "الطلبات المرسلة", "送信リクエスト"],
      ["قبول", "Accept", "Annehmen", "قبول", "承認"],
      ["رد", "Decline", "Ablehnen", "رفض", "拒否"],
      ["در انتظار", "Pending", "Ausstehend", "قيد الانتظار", "保留中"],
      ["درخواست دریافتی ندارید.", "No received requests.", "Keine erhaltenen Anfragen.", "لا توجد طلبات واردة.", "受信リクエストはありません。"],
      ["درخواستی نفرستاده‌اید.", "You haven't sent any requests.", "Du hast keine Anfragen gesendet.", "لم ترسل أي طلبات.", "送信したリクエストはありません。"],
      ["مخاطبین", "Contacts", "Kontakte", "جهات الاتصال", "連絡先"],
      ["تماس", "Call", "Anrufen", "اتصال", "通話"],
      ["هنوز مخاطبی ندارید.", "You have no contacts yet.", "Du hast noch keine Kontakte.", "ليس لديك جهات اتصال بعد.", "まだ連絡先がありません。"],
      ["آیدی را وارد کنید", "Enter an ID", "ID eingeben", "أدخل المعرّف", "IDを入力してください"],
      ["این آیدی خودتان است", "That's your own ID", "Das ist deine eigene ID", "هذا معرّفك أنت", "これはあなた自身のIDです"],
      ["کاربری با این آیدی پیدا نشد", "No user found with this ID", "Kein Nutzer mit dieser ID gefunden", "لم يتم العثور على مستخدم بهذا المعرّف", "このIDのユーザーは見つかりません"],
      ["درخواست ارسال شد", "Request sent", "Anfrage gesendet", "تم إرسال الطلب", "リクエストを送信しました"],
      ["قبلاً درخواست داده‌اید", "You've already sent a request", "Du hast bereits eine Anfrage gesendet", "لقد أرسلت طلبًا من قبل", "すでにリクエスト済みです"],
      ["ارتباط با پشتیبانی", "Contact support", "Support kontaktieren", "التواصل مع الدعم", "サポートに連絡"],
      ["فعالیت", "Activity", "Aktivität", "النشاط", "アクティビティ"],
      ["تغییر عکس", "Change photo", "Foto ändern", "تغيير الصورة", "写真を変更"],
      ["تغییر نام", "Change name", "Name ändern", "تغيير الاسم", "名前を変更"],
      ["نام جدید", "New name", "Neuer Name", "الاسم الجديد", "新しい名前"],
      ["تایید", "Confirm", "Bestätigen", "تأكيد", "確認"],
      ["لغو", "Cancel", "Abbrechen", "إلغاء", "キャンセル"],
      ["بستن", "Close", "Schließen", "إغلاق", "閉じる"],
      ["لینک پشتیبانی هنوز تنظیم نشده", "Support link isn't set yet", "Support-Link ist noch nicht eingerichtet", "لم يتم ضبط رابط الدعم بعد", "サポートリンクが未設定です"],
      ["فعالیتی ثبت نشده.", "No activity recorded.", "Keine Aktivität aufgezeichnet.", "لا يوجد نشاط مسجّل.", "アクティビティはありません。"],
      ["آیا اتاق عمومی ایجاد شود؟", "Create a public room?", "Öffentlichen Raum erstellen?", "هل تريد إنشاء غرفة عامة؟", "公開ルームを作成しますか？"],
      ["جستجو...", "Search...", "Suchen...", "بحث...", "検索..."],
      ["موسیقی", "Music", "Musik", "موسيقى", "音楽"],
      ["فیلم", "Film", "Film", "فيلم", "映画"],
      ["افزودن لینک", "Add link", "Link hinzufügen", "إضافة رابط", "リンクを追加"],
      ["پیام...", "Message...", "Nachricht...", "رسالة...", "メッセージ..."],
      ["خروج از اتاق", "Leave room", "Raum verlassen", "مغادرة الغرفة", "ルームを退出"],
      ["بستن برای همه", "Close for everyone", "Für alle schließen", "إغلاق للجميع", "全員のために閉じる"],
      ["بستن برای خودم", "Close for me", "Für mich schließen", "إغلاق لي فقط", "自分だけ閉じる"],
      ["از اتاق خارج می‌شوید؟", "Leave the room?", "Den Raum verlassen?", "هل تريد مغادرة الغرفة؟", "ルームを退出しますか？"],
      ["خروج", "Leave", "Verlassen", "خروج", "退出"],
      ["مدیر شما را ساکت کرده است", "An admin has muted you", "Ein Admin hat dich stummgeschaltet", "قام المشرف بكتمك", "管理者にミュートされています"],
      ["دسترسی به میکروفون ممکن نشد", "Couldn't access the microphone", "Kein Zugriff auf das Mikrofon", "تعذّر الوصول إلى الميكروفون", "マイクにアクセスできませんでした"],
      ["برای شنیده‌شدن، LiveKit را وصل کنید", "To be heard, connect LiveKit", "Zum Gehörtwerden LiveKit verbinden", "للتحدث، قم بتوصيل LiveKit", "声を届けるにはLiveKitを接続してください"],
      ["متصل", "Connected", "Verbunden", "متصل", "接続済み"],
      ["ناپایدار", "Unstable", "Instabil", "غير مستقر", "不安定"],
      ["قطع اتصال", "Disconnected", "Getrennt", "انقطع الاتصال", "切断"],
      ["اتصال LiveKit برقرار نیست", "LiveKit isn't connected", "LiveKit ist nicht verbunden", "LiveKit غير متصل", "LiveKitに接続されていません"],
      ["توکن خالی", "Empty token", "Leeres Token", "رمز فارغ", "トークンが空です"],
      ["چت غیرفعال است", "Chat is disabled", "Chat ist deaktiviert", "الدردشة معطّلة", "チャットは無効です"],
      ["جستجو برای شما فعال نیست", "Search isn't enabled for you", "Die Suche ist für dich nicht aktiviert", "البحث غير مفعّل لك", "検索は利用できません"],
      ["ابتدا دوربین را ببندید", "Close the camera first", "Schließe zuerst die Kamera", "أغلق الكاميرا أولاً", "先にカメラを閉じてください"],
      ["نتیجه‌ای پیدا نشد؛ لینک یوتیوب را امتحان کنید", "No results found; try a YouTube link", "Keine Ergebnisse; versuche einen YouTube-Link", "لم يتم العثور على نتائج؛ جرّب رابط يوتيوب", "見つかりません。YouTubeのリンクをお試しください"],
      ["این رسانه قابل پخش نیست", "This media can't be played", "Dieses Medium kann nicht abgespielt werden", "لا يمكن تشغيل هذه الوسائط", "このメディアは再生できません"],
      ["توقف/پخش همه", "Pause/play for all", "Pause/Start für alle", "إيقاف/تشغيل للجميع", "全員の一時停止/再生"],
      ["تمام صفحه", "Fullscreen", "Vollbild", "ملء الشاشة", "全画面"],
      ["افقی", "Landscape", "Querformat", "أفقي", "横向き"],
      ["بازگشت", "Back", "Zurück", "رجوع", "戻る"],
      ["عمودی", "Portrait", "Hochformat", "عمودي", "縦向き"],
      ["دوربین بسته شود؟", "Turn the camera off?", "Kamera ausschalten?", "هل تريد إغلاق الكاميرا؟", "カメラをオフにしますか？"],
      ["دوربین باز شود؟", "Turn the camera on?", "Kamera einschalten?", "هل تريد فتح الكاميرا؟", "カメラをオンにしますか？"],
      ["خیر", "No", "Nein", "لا", "いいえ"],
      ["بله", "Yes", "Ja", "نعم", "はい"],
      ["ابتدا فیلم را ببندید", "Close the film first", "Schließe zuerst den Film", "أغلق الفيلم أولاً", "先に映画を閉じてください"],
      ["باز کردن", "Open", "Öffnen", "فتح", "開く"],
      ["دسترسی به دوربین ممکن نشد", "Couldn't access the camera", "Kein Zugriff auf die Kamera", "تعذّر الوصول إلى الكاميرا", "カメラにアクセスできませんでした"],
      ["تنظیمات چت", "Chat settings", "Chat-Einstellungen", "إعدادات الدردشة", "チャット設定"],
      ["حذف نویز", "Noise reduction", "Rauschunterdrückung", "إزالة الضوضاء", "ノイズ除去"],
      ["حالت هدفون (کیفیت بهتر صدا)", "Headphone mode (better sound quality)", "Kopfhörermodus (bessere Klangqualität)", "وضع السماعات (جودة صوت أفضل)", "ヘッドホンモード（高音質）"],
      ["حالت روز", "Day mode", "Tagmodus", "الوضع النهاري", "デイモード"],
      ["لینک اتاق", "Room link", "Raumlink", "رابط الغرفة", "ルームリンク"],
      ["مدیریت", "Management", "Verwaltung", "الإدارة", "管理"],
      ["صف (بازی دسته‌جمعی)", "Queue (group game)", "Warteschlange (Gruppenspiel)", "الدور (لعبة جماعية)", "順番（グループゲーム）"],
      ["صف", "Queue", "Warteschlange", "الدور", "順番"],
      ["دعوت با آیدی", "Invite by ID", "Per ID einladen", "دعوة بالمعرّف", "IDで招待"],
      ["آیدی دوست", "Friend's ID", "ID des Freundes", "معرّف الصديق", "友達のID"],
      ["دعوت", "Invite", "Einladen", "دعوة", "招待"],
      ["همه (به‌جز مدیران)", "Everyone (except admins)", "Alle (außer Admins)", "الجميع (عدا المشرفين)", "全員（管理者を除く）"],
      ["سکوت همه", "Mute all", "Alle stummschalten", "كتم الجميع", "全員をミュート"],
      ["آزادسازی همه", "Unmute all", "Alle freigeben", "إلغاء كتم الجميع", "全員のミュート解除"],
      ["جستجو برای اعضا", "Search for members", "Suche für Mitglieder", "البحث للأعضاء", "メンバーにも検索を許可"],
      ["اعضا", "Members", "Mitglieder", "الأعضاء", "メンバー"],
      ["حذف مدیری", "Remove admin", "Admin entfernen", "إزالة المشرف", "管理者を解除"],
      ["مدیر کن", "Make admin", "Zum Admin machen", "اجعله مشرفًا", "管理者にする"],
      ["آزادسازی", "Unmute", "Freigeben", "إلغاء الكتم", "ミュート解除"],
      ["سکوت", "Mute", "Stummschalten", "كتم", "ミュート"],
      ["عضو دیگری در اتاق نیست.", "No other members in the room.", "Keine weiteren Mitglieder im Raum.", "لا يوجد أعضاء آخرون في الغرفة.", "ルームには他のメンバーがいません。"],
      ["در کال", "In call", "Im Anruf", "في المكالمة", "通話中"],
      ["به این اتاق وارد می‌شوید؟", "Join this room?", "Diesem Raum beitreten?", "هل تريد دخول هذه الغرفة؟", "このルームに入りますか？"],
      ["لینک کپی شد", "Link copied", "Link kopiert", "تم نسخ الرابط", "リンクをコピーしました"],
      ["دعوت ارسال شد", "Invitation sent", "Einladung gesendet", "تم إرسال الدعوة", "招待を送信しました"],
      ["همه ساکت شدند", "Everyone was muted", "Alle wurden stummgeschaltet", "تم كتم الجميع", "全員をミュートしました"],
      ["همه آزاد شدند", "Everyone was unmuted", "Alle wurden freigegeben", "تم إلغاء كتم الجميع", "全員のミュートを解除しました"],
      ["مدیر شما را ساکت کرد", "An admin muted you", "Ein Admin hat dich stummgeschaltet", "قام المشرف بكتمك", "管理者にミュートされました"],
      ["اجازه صحبت دارید", "You can speak now", "Du darfst sprechen", "يمكنك التحدث الآن", "発言できます"],
      ["تم‌ها", "Themes", "Designs", "السمات", "テーマ"],
      ["پیش‌فرض", "Default", "Standard", "الافتراضي", "デフォルト"],
      ["طلایی", "Gold", "Gold", "ذهبي", "ゴールド"],
      ["فضایی", "Cosmos", "Kosmos", "فضائي", "コスモス"],
      ["هفت‌رنگ", "Rainbow", "Regenbogen", "قوس قزح", "レインボー"],
      ["سفید", "White", "Weiß", "أبيض", "ホワイト"],
      ["تاریک", "Dark", "Dunkel", "داكن", "ダーク"],
      ["تم اختصاصی", "Exclusive theme", "Exklusives Design", "سمة حصرية", "限定テーマ"],
      ["درخواست بازگشایی تم برای مالک ارسال شد", "Unlock request sent to the owner", "Freischaltungsanfrage an den Besitzer gesendet", "تم إرسال طلب فتح السمة إلى المالك", "テーマ解除のリクエストをオーナーに送信しました"],
      ["قبلاً درخواست داده‌اید؛ منتظر تأیید مالک باشید", "Already requested; wait for the owner's approval", "Bereits angefragt; warte auf die Zustimmung des Besitzers", "لقد قدّمت الطلب من قبل؛ انتظر موافقة المالك", "リクエスト済みです。オーナーの承認をお待ちください"],
      ["درخواست‌های تم", "Theme requests", "Design-Anfragen", "طلبات السمات", "テーマのリクエスト"],
      ["درخواستی نیست.", "No requests.", "Keine Anfragen.", "لا توجد طلبات.", "リクエストはありません。"],
      ["نام برنامه", "App name", "App-Name", "اسم التطبيق", "アプリ名"],
      ["نوع بازی", "Game type", "Spieltyp", "نوع اللعبة", "ゲームの種類"],
      ["تاس: گرداننده می‌تواند به نفر فعلی اجازه تاس‌انداختن بدهد.", "Dice: the host can let the current player roll the dice.", "Würfel: Der Spielleiter kann dem aktuellen Spieler das Würfeln erlauben.", "النرد: يمكن للمضيف السماح للاعب الحالي برمي النرد.", "サイコロ：ホストが現在のプレイヤーに振る許可を出せます。"],
      ["عادی", "Normal", "Normal", "عادي", "通常"],
      ["تاس", "Dice", "Würfel", "نرد", "サイコロ"],
      ["صف بازی", "Game queue", "Spielwarteschlange", "دور اللعبة", "ゲームの順番"],
      ["حذف", "Remove", "Entfernen", "حذف", "削除"],
      ["افزودن", "Add", "Hinzufügen", "إضافة", "追加"],
      ["شروع", "Start", "Starten", "ابدأ", "開始"],
      ["فقط سازنده بازی می‌تواند ویرایش کند", "Only the game creator can edit", "Nur der Spielersteller kann bearbeiten", "يمكن لمنشئ اللعبة فقط التعديل", "ゲームの作成者のみ編集できます"],
      ["حداقل یک نفر را اضافه کن", "Add at least one person", "Füge mindestens eine Person hinzu", "أضف شخصًا واحدًا على الأقل", "最低1人は追加してください"],
      ["قبلی", "Previous", "Zurück", "السابق", "前へ"],
      ["بعدی", "Next", "Weiter", "التالي", "次へ"],
      ["پایان", "End", "Beenden", "إنهاء", "終了"],
      ["نوبت تو نیست؛ منتظر تایید گرداننده", "It's not your turn; wait for the host's approval", "Du bist nicht dran; warte auf die Freigabe des Spielleiters", "ليس دورك؛ انتظر موافقة المضيف", "あなたの番ではありません。ホストの承認をお待ちください"],
      ["لغو پاسخ", "Cancel reply", "Antwort abbrechen", "إلغاء الرد", "返信を取り消す"],
      ["۷ ثانیه", "7 seconds", "7 Sekunden", "7 ثوانٍ", "7秒"],
      ["۱۵ ثانیه", "15 seconds", "15 Sekunden", "15 ثانية", "15秒"],
      ["۳ دقیقه", "3 minutes", "3 Minuten", "3 دقائق", "3分"],
      ["۵ دقیقه", "5 minutes", "5 Minuten", "5 دقائق", "5分"],
      ["۱۰ دقیقه", "10 minutes", "10 Minuten", "10 دقائق", "10分"],
      ["هیچ‌وقت پاک نشود", "Never delete", "Nie löschen", "عدم الحذف أبدًا", "削除しない"],
      ["پیام‌ها پاک نمی‌شوند.", "Messages are not deleted.", "Nachrichten werden nicht gelöscht.", "لا يتم حذف الرسائل.", "メッセージは削除されません。"],
      ["با دوبار لمس روی هر پیام می‌توانید به آن پاسخ بدهید.", "Double-tap any message to reply to it.", "Tippe doppelt auf eine Nachricht, um zu antworten.", "اضغط مرتين على أي رسالة للرد عليها.", "メッセージをダブルタップすると返信できます。"],
      ["پاسخ دادن به پیام‌ها فقط در حالت‌های بالاتر از ۱۵ ثانیه فعال است.", "Replying is only available for settings above 15 seconds.", "Antworten ist nur bei Einstellungen über 15 Sekunden möglich.", "الرد متاح فقط عند الإعدادات التي تزيد عن 15 ثانية.", "返信は15秒より長い設定でのみ利用できます。"],
      ["ماندگاری پیام‌ها", "Message lifetime", "Nachrichtendauer", "مدة بقاء الرسائل", "メッセージの保持時間"],
      ["چت فعال باشد", "Chat enabled", "Chat aktiviert", "تفعيل الدردشة", "チャットを有効にする"],
      ["فقط مدیران می‌توانند این تنظیمات را تغییر دهند.", "Only admins can change these settings.", "Nur Admins können diese Einstellungen ändern.", "يمكن للمشرفين فقط تغيير هذه الإعدادات.", "この設定は管理者のみ変更できます。"],
      ["در صف پخش", "Up next", "Als Nächstes", "في قائمة التشغيل", "再生キュー"],
      ["رسانه", "Media", "Medium", "وسائط", "メディア"],
      ["ویدیوی یوتیوب", "YouTube video", "YouTube-Video", "فيديو يوتيوب", "YouTube動画"],
      ["صاحب این ویدیو اجازه پخش در برنامه‌های دیگر را نداده است", "The owner doesn't allow this video to play in other apps", "Der Besitzer erlaubt die Wiedergabe in anderen Apps nicht", "صاحب الفيديو لا يسمح بتشغيله في تطبيقات أخرى", "この動画は他のアプリでの再生が許可されていません"],
      ["این ویدیو پیدا نشد یا خصوصی است", "This video wasn't found or is private", "Dieses Video wurde nicht gefunden oder ist privat", "لم يتم العثور على الفيديو أو أنه خاص", "この動画は見つからないか非公開です"],
      ["پخش زنده پشتیبانی نمی‌شود", "Live streams aren't supported", "Livestreams werden nicht unterstützt", "البث المباشر غير مدعوم", "ライブ配信には対応していません"],
      ["بررسی لینک ممکن نشد؛ اینترنت را بررسی کنید", "Couldn't check the link; check your internet", "Link konnte nicht geprüft werden; prüfe dein Internet", "تعذّر فحص الرابط؛ تحقق من الإنترنت", "リンクを確認できません。ネット接続をご確認ください"],
      ["از این لینک پاسخی نیامد؛ قابل پخش نیست", "No response from this link; it can't be played", "Keine Antwort von diesem Link; nicht abspielbar", "لا استجابة من هذا الرابط؛ لا يمكن تشغيله", "このリンクから応答がなく、再生できません"],
      ["این لینک فایل صوتی یا تصویری قابل پخش نیست", "This link isn't a playable audio or video file", "Dieser Link ist keine abspielbare Audio- oder Videodatei", "هذا الرابط ليس ملفًا صوتيًا أو مرئيًا قابلًا للتشغيل", "このリンクは再生可能な音声・動画ファイルではありません"],
      ["این یک لینک معتبر نیست", "This isn't a valid link", "Das ist kein gültiger Link", "هذا ليس رابطًا صالحًا", "有効なリンクではありません"],
      ["فقط لینک https پشتیبانی می‌شود", "Only https links are supported", "Nur https-Links werden unterstützt", "روابط https فقط هي المدعومة", "httpsリンクのみ対応しています"],
      ["لینک ویدیوی یوتیوب کامل نیست", "The YouTube video link is incomplete", "Der YouTube-Link ist unvollständig", "رابط فيديو يوتيوب غير مكتمل", "YouTube動画のリンクが不完全です"],
      ["لینک خیلی طولانی است", "The link is too long", "Der Link ist zu lang", "الرابط طويل جدًا", "リンクが長すぎます"],
      ["افزودن لینک برای شما فعال نیست", "Adding links isn't enabled for you", "Links hinzufügen ist für dich nicht aktiviert", "إضافة الروابط غير مفعّلة لك", "リンクの追加は利用できません"],
      ["پخش از لینک", "Play from link", "Von Link abspielen", "تشغيل من رابط", "リンクから再生"],
      ["لینک یوتیوب یا لینک مستقیم https رسانه را بچسبانید", "Paste a YouTube link or a direct https media link", "YouTube-Link oder direkten https-Medienlink einfügen", "الصق رابط يوتيوب أو رابطًا مباشرًا https للوسائط", "YouTubeリンクまたはhttpsのメディア直リンクを貼り付け"],
      ["فقط لینک یوتیوب و لینک مستقیم https فایل صوتی یا تصویری؛ پخش زنده پشتیبانی نمی‌شود.", "Only YouTube links and direct https audio or video file links; live streams aren't supported.", "Nur YouTube-Links und direkte https-Links zu Audio- oder Videodateien; Livestreams werden nicht unterstützt.", "روابط يوتيوب وروابط https المباشرة لملفات الصوت أو الفيديو فقط؛ البث المباشر غير مدعوم.", "YouTubeリンクと、音声・動画ファイルのhttps直リンクのみ。ライブ配信は非対応です。"],
      ["در حال بررسی لینک…", "Checking the link…", "Link wird geprüft…", "جارٍ فحص الرابط…", "リンクを確認中…"],
      ["قابل پخش است", "Playable", "Abspielbar", "قابل للتشغيل", "再生できます"],
      ["افزودن به صف", "Add to queue", "Zur Warteschlange hinzufügen", "إضافة إلى القائمة", "キューに追加"],
      ["پخش", "Play", "Abspielen", "تشغيل", "再生"],
      ["صف پر است؛ حداکثر ۳ مورد", "Queue is full; maximum 3 items", "Warteschlange voll; maximal 3 Einträge", "القائمة ممتلئة؛ الحد الأقصى 3", "キューがいっぱいです（最大3件）"],
      ["به صف پخش اضافه شد", "Added to the play queue", "Zur Wiedergabeliste hinzugefügt", "تمت الإضافة إلى قائمة التشغيل", "再生キューに追加しました"],
      ["قطع", "Hang up", "Auflegen", "إنهاء", "切る"],
      ["جواب", "Answer", "Annehmen", "رد", "応答"],
      ["تماس ورودی", "Incoming call", "Eingehender Anruf", "مكالمة واردة", "着信"],
      ["تماس صوتی ویسکال…", "VisCall voice call…", "VisCall-Sprachanruf…", "مكالمة صوتية فيسكال…", "ビスコール音声通話…"],
      ["تماس را قطع کرد", "Hung up the call", "Hat aufgelegt", "أنهى المكالمة", "通話を切りました"],
      ["در حال بازی مافیا رویال است", "Is playing Mafia Royale", "Spielt Mafia Royale", "يلعب مافيا رويال", "マフィア・ロイヤルをプレイ中"],
      ["در ویسکال است", "Is in VisCall", "Ist in VisCall", "في فيسكال", "ビスコールにいます"],
      ["وضعیت اینترنت ROYAL", "ROYAL internet status", "ROYAL-Internetstatus", "حالة إنترنت ROYAL", "ROYALのネット状態"],
      ["در حال بررسی…", "Checking…", "Wird geprüft…", "جارٍ الفحص…", "確認中…"],
      ["وضعیت اینترنت شما", "Your internet status", "Dein Internetstatus", "حالة إنترنتك", "あなたのネット状態"],
      ["اینترنت قطع است", "Offline", "Offline", "لا يوجد اتصال بالإنترنت", "オフライン"],
      ["اتصال برقرار نشد", "Couldn't connect", "Verbindung fehlgeschlagen", "تعذّر الاتصال", "接続できません"],
      ["خوب", "Good", "Gut", "جيد", "良好"],
      ["ضعیف", "Weak", "Schwach", "ضعيف", "弱い"],
      ["افتضاح", "Terrible", "Schlecht", "سيئ جدًا", "非常に悪い"],
      ["زبان", "Language", "Sprache", "اللغة", "言語"],
      ["ویسکال", "VisCall", "VisCall", "فيسكال", "ビスコール"],
      ["کاتالوگ بازی‌ها", "Game catalog", "Spielkatalog", "كتالوج الألعاب", "ゲームカタログ"],
      ["جستجوی بازی...", "Search games...", "Spiele suchen...", "ابحث عن لعبة...", "ゲームを検索..."],
      ["همه", "All", "Alle", "الكل", "すべて"],
      ["آرکید", "Arcade", "Arcade", "أركيد", "アーケード"],
      ["فکری", "Puzzle", "Denkspiele", "ألغاز", "パズル"],
      ["مسابقه‌ای", "Competitive", "Wettbewerb", "تنافسي", "対戦"],
      ["اکشن", "Action", "Action", "أكشن", "アクション"],
      ["استراتژی", "Strategy", "Strategie", "استراتيجية", "ストラテジー"],
      ["ماجراجویی", "Adventure", "Abenteuer", "مغامرات", "アドベンチャー"],
      ["ورزشی", "Sports", "Sport", "رياضة", "スポーツ"],
      ["سرگرمی", "Casual", "Unterhaltung", "ترفيه", "カジュアル"],
      ["سایر", "Other", "Sonstige", "أخرى", "その他"],
      ["اورجینال", "Original", "Original", "أصلي", "オリジナル"],
      ["دسکتاپ", "Desktop", "Desktop", "سطح المكتب", "デスクトップ"],
      ["نمایش بیشتر", "Show more", "Mehr anzeigen", "عرض المزيد", "もっと見る"],
      ["بازی‌ای پیدا نشد", "No games found", "Keine Spiele gefunden", "لم يتم العثور على ألعاب", "ゲームが見つかりません"],
      ["اتصال به کاتالوگ بازی‌ها برقرار نشد", "Couldn't connect to the game catalog", "Verbindung zum Spielekatalog fehlgeschlagen", "تعذّر الاتصال بكتالوج الألعاب", "ゲームカタログに接続できません"],
      ["اینترنت را بررسی کنید و دوباره تلاش کنید.", "Check your internet and try again.", "Prüfe dein Internet und versuche es erneut.", "تحقق من الإنترنت وحاول مرة أخرى.", "ネット接続を確認して、もう一度お試しください。"],
      ["تلاش دوباره", "Try again", "Erneut versuchen", "حاول مرة أخرى", "再試行"],
      ["بارگذاری دوباره", "Reload", "Neu laden", "إعادة التحميل", "再読み込み"],
      ["توضیحات", "Details", "Details", "التفاصيل", "詳細"],
      ["در حال بارگذاری بازی…", "Loading the game…", "Spiel wird geladen…", "جارٍ تحميل اللعبة…", "ゲームを読み込み中…"],
      ["اگر بازی باز نشد، بارگذاری دوباره را بزنید یا آن را در PlayKovo باز کنید.", "If the game doesn't open, press reload or open it on PlayKovo.", "Wenn das Spiel nicht startet, lade neu oder öffne es auf PlayKovo.", "إذا لم تفتح اللعبة، اضغط إعادة التحميل أو افتحها على PlayKovo.", "ゲームが開かない場合は、再読み込みするかPlayKovoで開いてください。"],
      ["ادامه در سایت PlayKovo", "Continue on PlayKovo", "Auf PlayKovo fortfahren", "المتابعة على PlayKovo", "PlayKovoで続ける"],
      ["این بازی فقط برای کامپیوتر است", "This game is for computers only", "Dieses Spiel ist nur für Computer", "هذه اللعبة للكمبيوتر فقط", "このゲームはパソコン専用です"]
    ].forEach((r) => DICT.set(NRM(r[0]), r.slice(1)));
    ;
    PATS = [
      ["^اتاق (\\S+)$", "Room {1}", "Raum {1}", "الغرفة {1}", "ルーム {1}"],
      ["^ایجاد اتاق (\\S+)$", "Created room {1}", "Raum {1} erstellt", "تم إنشاء الغرفة {1}", "ルーム {1} を作成"],
      ["^ورود به اتاق (\\S+)$", "Joined room {1}", "Raum {1} beigetreten", "دخول الغرفة {1}", "ルーム {1} に入室"],
      ["^دعوت از (.+)$", "Invitation from {1}", "Einladung von {1}", "دعوة من {1}", "{1} からの招待"],
      ["^دریافت دعوت‌ها ناموفق: (.+)$", "Couldn't load invitations: {t1}", "Einladungen konnten nicht geladen werden: {t1}", "تعذّر تحميل الدعوات: {t1}", "招待を読み込めません: {t1}"],
      ["^درخواست مخاطب برای (.+)$", "Contact request for {1}", "Kontaktanfrage für {1}", "طلب جهة اتصال لـ {1}", "{1} への連絡先リクエスト"],
      ["^قبول درخواست (.+)$", "Accepted request {1}", "Anfrage {1} angenommen", "تم قبول طلب {1}", "{1} のリクエストを承認"],
      ["^رد درخواست (.+)$", "Declined request {1}", "Anfrage {1} abgelehnt", "تم رفض طلب {1}", "{1} のリクエストを拒否"],
      ["^(\\d+) نفر$", "{1} people", "{1} Personen", "{1} أشخاص", "{1}人"],
      ["^پاسخ به (.+)$", "Reply to {1}", "Antwort an {1}", "الرد على {1}", "{1} に返信"],
      ["^تماس بی‌پاسخ از (.*)$", "Missed call from {1}", "Verpasster Anruf von {1}", "مكالمة فائتة من {1}", "{1} からの不在着信"],
      ["^در حال زنگ زدن به (.+)…$", "Calling {1}…", "Rufe {1} an…", "جارٍ الاتصال بـ {1}…", "{1} を呼び出し中…"],
      ["^(.+) آنلاین نیست$", "{1} isn't online", "{1} ist nicht online", "{1} غير متصل", "{1} はオンラインではありません"],
      ["^خطای سرور \\((\\d+)\\)$", "Server error ({1})", "Serverfehler ({1})", "خطأ في الخادم ({1})", "サーバーエラー ({1})"],
      ["^سرور توکن (\\d+)$", "Token server {1}", "Token-Server {1}", "خادم الرمز {1}", "トークンサーバー {1}"],
      ["^اتصال LiveKit برقرار نشد: ?(.*)$", "LiveKit connection failed: {1}", "LiveKit-Verbindung fehlgeschlagen: {1}", "تعذّر اتصال LiveKit: {1}", "LiveKit接続に失敗: {1}"],
      ["^(.+) \\(پیش‌فرض\\)$", "{t1} (default)", "{t1} (Standard)", "{t1} (الافتراضي)", "{t1}（デフォルト）"],
      ["^(.+) \\(قفل\\)$", "{t1} (locked)", "{t1} (gesperrt)", "{t1} (مقفل)", "{t1}（ロック中）"],
      ["^پیام‌ها پس از (.+) از صفحه پاک می‌شوند\\.$", "Messages disappear after {t1}.", "Nachrichten verschwinden nach {t1}.", "تختفي الرسائل بعد {t1}.", "メッセージは{t1}後に消えます。"],
      ["^خوش آمدی، (.+)$", "Welcome, {1}", "Willkommen, {1}", "أهلاً بك، {1}", "ようこそ、{1}"],
      ["^(\\d+) بازی$", "{1} games", "{1} Spiele", "{1} لعبة", "{1}ゲーム"]
    ].map((p) => [new RegExp(NRM(p[0])), ...p.slice(1)]);
    ;
    ST = /* @__PURE__ */ new WeakMap();
    ;
    FAR = /[\u0600-\u06FF]/;
    ;
    AT = ["placeholder", "aria-label", "title", "alt"];
    ;
    SKIP = /^(SCRIPT|STYLE|TEXTAREA)$/;
    ;
    I18O = null;
  }
  Object.defineProperty(globalThis, "LANGS", { configurable: true, get: () => LANGS });
  Object.defineProperty(globalThis, "LCI", { configurable: true, get: () => LCI });
  Object.defineProperty(globalThis, "LOC", { configurable: true, get: () => LOC });
  Object.defineProperty(globalThis, "langRow", { configurable: true, get: () => langRow, set: (v) => {
    langRow = v;
  } });
  Object.defineProperty(globalThis, "mafiaTheme", { configurable: true, get: () => mafiaTheme, set: (v) => {
    mafiaTheme = v;
  } });
  Object.defineProperty(globalThis, "NRM", { configurable: true, get: () => NRM });
  Object.defineProperty(globalThis, "DICT", { configurable: true, get: () => DICT });
  Object.defineProperty(globalThis, "PATS", { configurable: true, get: () => PATS });
  Object.defineProperty(globalThis, "trStr", { configurable: true, get: () => trStr, set: (v) => {
    trStr = v;
  } });
  Object.defineProperty(globalThis, "ST", { configurable: true, get: () => ST });
  Object.defineProperty(globalThis, "FAR", { configurable: true, get: () => FAR });
  Object.defineProperty(globalThis, "AT", { configurable: true, get: () => AT });
  Object.defineProperty(globalThis, "trNode", { configurable: true, get: () => trNode, set: (v) => {
    trNode = v;
  } });
  Object.defineProperty(globalThis, "trAttrs", { configurable: true, get: () => trAttrs, set: (v) => {
    trAttrs = v;
  } });
  Object.defineProperty(globalThis, "SKIP", { configurable: true, get: () => SKIP });
  Object.defineProperty(globalThis, "trTree", { configurable: true, get: () => trTree, set: (v) => {
    trTree = v;
  } });
  Object.defineProperty(globalThis, "I18O", { configurable: true, get: () => I18O, set: (v) => {
    I18O = v;
  } });
  Object.defineProperty(globalThis, "i18nOn", { configurable: true, get: () => i18nOn, set: (v) => {
    i18nOn = v;
  } });
  Object.defineProperty(globalThis, "applyLangAttrs", { configurable: true, get: () => applyLangAttrs, set: (v) => {
    applyLangAttrs = v;
  } });
  Object.defineProperty(globalThis, "setLang", { configurable: true, get: () => setLang, set: (v) => {
    setLang = v;
  } });
  Object.defineProperty(globalThis, "initI18n", { configurable: true, get: () => initI18n, set: (v) => {
    initI18n = v;
  } });

  // src/app/03-auth.ts
  var sharedAuthClient;
  var sharedIdentityReady;
  var sharedIdentityError;
  var log;
  var toast;
  var appName;
  var esc;
  var AVP;
  var avh;
  var jb;
  async function initSharedIdentity() {
    try {
      if (!window.supabase?.createClient) throw new Error("کتابخانه احراز هویت بارگذاری نشد");
      sharedAuthClient = window.supabase.createClient(CONFIG.AUTH_SUPABASE_URL, CONFIG.AUTH_SUPABASE_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
      let { data, error } = await sharedAuthClient.auth.getSession();
      if (error) throw error;
      let user = data.session?.user || null;
      if (!user) {
        const result = await sharedAuthClient.auth.signInAnonymously({ options: { data: { display_name: S.name || "بازیکن ویسکال", source: "voicecall" } } });
        if (result.error) throw result.error;
        user = result.data.user;
      }
      if (!user?.id) throw new Error("شناسه کاربر از سرور دریافت نشد");
      if (S.id !== user.id) {
        S.legacyId = S.legacyId || S.id;
        S.id = user.id;
        save();
      }
      sharedIdentityReady = true;
      return user;
    } catch (e) {
      sharedIdentityError = e?.message || "ورود مشترک ناموفق بود";
      console.error("Shared identity unavailable:", e);
      return null;
    }
  }
  function prune() {
    const n = Date.now();
    S.act = S.act.filter((a) => n - (a.ts || 0) < 864e5).slice(0, 50);
    S.rooms.history = S.rooms.history.filter((r) => n - (r.ts || 0) < 3e5);
    S.rooms.invited = (S.rooms.invited || []).filter((r) => n - (r.ts || n) < 6e5);
  }
  async function sb(path, opt) {
    if (CONFIG.SECURE_WRITES && opt && opt.method && /^vc_(profiles|requests|invites|themes)\b/.test(path)) return secureWrite(path, opt);
    if (!CONFIG.SB_URL || !CONFIG.SB_KEY) throw new Error("کلید Supabase هنوز در CONFIG وارد نشده");
    const r = await fetch(CONFIG.SB_URL + "/rest/v1/" + path, { ...opt, headers: { apikey: CONFIG.SB_KEY, ...CONFIG.SB_KEY.startsWith("sb_") ? {} : { Authorization: "Bearer " + CONFIG.SB_KEY }, "Content-Type": "application/json", Prefer: "return=minimal", ...opt && opt.headers } });
    if (!r.ok) {
      const e = new Error("خطای سرور (" + r.status + ")");
      e.code = r.status;
      throw e;
    }
    const t = await r.text();
    return t ? JSON.parse(t) : null;
  }
  async function secureWrite(path, opt) {
    const [table, query = ""] = path.split("?"), q = new URLSearchParams(query), eq = (k) => (q.get(k) || "").replace(/^eq\./, "");
    let authToken = "";
    try {
      authToken = (await sharedAuthClient?.auth.getSession())?.data.session?.access_token || "";
    } catch (e) {
    }
    try {
      return await RY.api("vc_write", { table, method: opt.method, data: JSON.parse(opt.body), id: eq("id"), from_id: eq("from_id"), to_id: eq("to_id"), authToken });
    } catch (e) {
      if (e.message === "duplicate") e.code = 409;
      throw e;
    }
  }
  function syncProfile() {
    sb("vc_profiles?on_conflict=id", { ...jb({ id: S.id, name: S.name, photo: S.photo }), headers: { Prefer: "resolution=merge-duplicates,return=minimal" } }).catch(() => {
    });
  }
  function dlg(html, btns) {
    const m = document.createElement("div");
    m.className = "mask";
    m.innerHTML = `<div class="dlg">${html}<div class="row"></div></div>`;
    const row = m.querySelector(".row");
    btns.forEach(([l, cls, fn]) => {
      const b = document.createElement("button");
      b.className = "btn " + (cls || "");
      b.textContent = l;
      b.onclick = async () => {
        if (fn && await fn(m) === false) return;
        m.remove();
      };
      row.append(b);
    });
    document.body.append(m);
    const i = m.querySelector("input");
    i && i.focus();
    return m;
  }
  function __init23() {
    ;
    sharedAuthClient = null;
    ;
    sharedIdentityReady = false;
    ;
    sharedIdentityError = "";
    ;
    log = (t) => {
      S.act.unshift({ t, d: (/* @__PURE__ */ new Date()).toLocaleString(LOC()), ts: Date.now() });
      prune();
      save();
    };
    ;
    toast = (m) => {
      const e = document.createElement("div");
      e.className = "toast";
      e.textContent = m;
      document.body.append(e);
      setTimeout(() => e.remove(), 2800);
    };
    ;
    appName = () => S.app || CONFIG.APP_NAME;
    ;
    esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    ;
    AVP = [["#35e0ff", "#5b8cff"], ["#a77bff", "#ff5fa8"], ["#ffb35c", "#ff5f7a"], ["#2ee6a6", "#35c8ff"], ["#ff5fa8", "#ffc65c"], ["#7b8cff", "#c46bff"]];
    ;
    avh = (n, p) => {
      p = okPh(p) ? p : "";
      if (p) return `<div class="av ph" style="background-image:url('${esc(p).replace(/'/g, "%27")}')"></div>`;
      const g = AVP[[...String(n || "?")].reduce((a, c) => a + c.charCodeAt(0), 0) % AVP.length];
      return `<div class="av dv" style="--g1:${g[0]};--g2:${g[1]}"><i class="b"></i><i class="h"></i></div>`;
    };
    ;
    jb = (o) => ({ method: "POST", body: JSON.stringify(o) });
  }
  Object.defineProperty(globalThis, "sharedAuthClient", { configurable: true, get: () => sharedAuthClient, set: (v) => {
    sharedAuthClient = v;
  } });
  Object.defineProperty(globalThis, "sharedIdentityReady", { configurable: true, get: () => sharedIdentityReady, set: (v) => {
    sharedIdentityReady = v;
  } });
  Object.defineProperty(globalThis, "sharedIdentityError", { configurable: true, get: () => sharedIdentityError, set: (v) => {
    sharedIdentityError = v;
  } });
  Object.defineProperty(globalThis, "initSharedIdentity", { configurable: true, get: () => initSharedIdentity, set: (v) => {
    initSharedIdentity = v;
  } });
  Object.defineProperty(globalThis, "prune", { configurable: true, get: () => prune, set: (v) => {
    prune = v;
  } });
  Object.defineProperty(globalThis, "log", { configurable: true, get: () => log });
  Object.defineProperty(globalThis, "toast", { configurable: true, get: () => toast });
  Object.defineProperty(globalThis, "appName", { configurable: true, get: () => appName });
  Object.defineProperty(globalThis, "esc", { configurable: true, get: () => esc });
  Object.defineProperty(globalThis, "AVP", { configurable: true, get: () => AVP });
  Object.defineProperty(globalThis, "avh", { configurable: true, get: () => avh });
  Object.defineProperty(globalThis, "sb", { configurable: true, get: () => sb, set: (v) => {
    sb = v;
  } });
  Object.defineProperty(globalThis, "jb", { configurable: true, get: () => jb });
  Object.defineProperty(globalThis, "syncProfile", { configurable: true, get: () => syncProfile, set: (v) => {
    syncProfile = v;
  } });
  Object.defineProperty(globalThis, "dlg", { configurable: true, get: () => dlg, set: (v) => {
    dlg = v;
  } });

  // src/app/main.ts
  __init();
  __init2();
  __init23();
  __init6();
  __init19();
  __init12();
  __init15();
  __init16();
  __init3();
  __init8();
  __init13();
  __init21();
  __init11();
  __init20();
  __init14();
  __init22();
  __init4();
  __init5();
  __init18();
  __init9();
  __init7();
  __init17();
  __init10();
})();

// بسته شدن/باز شدن کیبورد
(() => {
  let last = window.innerHeight;
  window.addEventListener("resize", () => {
    const h = window.innerHeight, d = h - last;
    last = h;
    if (Math.abs(d) < 150 || !globalThis.R || !document.getElementById("cb")) return;
    R.kbDown = d > 0 ? 1 : 0;
    paintMsgs();
  });
})();

// کیفیت صدای میکروفون: خودکار، بهتر، کم‌مصرف
(() => {
  let mode = "auto";
  try {
    mode = localStorage.getItem("vc_aq") || "auto";
  } catch (e) {
  }
  async function apply() {
    try {
      const lp = globalThis.R && R.lk && R.lk.localParticipant;
      const pub = lp && lp.getTrackPublication("microphone");
      const sender = pub && pub.track && pub.track.sender;
      if (!sender) return;
      const q = lp.connectionQuality;
      const rate = mode == "hi" ? 32e3 : mode == "low" ? 14e3 : q == "excellent" ? 32e3 : q == "poor" || q == "lost" ? 14e3 : 24e3;
      const p = sender.getParameters();
      if (!p.encodings || !p.encodings.length || p.encodings[0].maxBitrate === rate) return;
      p.encodings[0].maxBitrate = rate;
      await sender.setParameters(p);
    } catch (e) {
    }
  }
  setInterval(apply, 4e3);
  globalThis.setAQ = (v) => {
    mode = v;
    try {
      localStorage.setItem("vc_aq", v);
    } catch (e) {
    }
    apply();
  };
  globalThis.aqRow = () => `<div class="li"><span>کیفیت صدای من</span><select onchange="setAQ(this.value)">${[["auto", "خودکار"], ["hi", "بهتر"], ["low", "کم‌مصرف"]].map(([v, t]) => `<option value="${v}" ${mode == v ? "selected" : ""}>${t}</option>`).join("")}</select></div>`;
})();
