// مدیریت زیرساخت صوتی: ادامه‌ی صفحه‌ی تنظیمات (فقط مالک؛ سرور بررسی می‌کند)
(() => {
  const ERR = { bad_params: "اطلاعات ناقص یا اشتباه است (۳۲ حرف)", duplicate: "این App ID قبلاً ثبت شده", project_in_use: "اتاقی از این پروژه استفاده می‌کند", project_disabled: "اول پروژه را فعال کنید" };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const api = (action, p) => globalThis.RY.api(action, p || {});

  function button(text, cls, run, note) {
    const b = el("button", "btn " + cls, text);
    b.type = "button";
    b.onclick = async () => {
      b.disabled = true;
      try { await run(); } catch (e) { note.textContent = ERR[e.message] || e.message || "خطا"; }
      b.disabled = false;
    };
    return b;
  }

  async function testConnection(id, note) {
    note.textContent = "در حال اتصال…";
    const t = await api("voice_test", { id }), start = Date.now();
    const v = globalThis.RoyalVoice.create("agora", { fetchToken: async () => t });
    try {
      await v.connect();
      note.textContent = `✅ وصل شد (${((Date.now() - start) / 1000).toFixed(1)} ثانیه)`;
    } finally {
      await v.disconnect();
    }
  }

  function form(p, reload, note) {
    const f = el("div", "vi-form");
    const input = (ph, value = "", type = "text") => { const i = el("input"); Object.assign(i, { placeholder: ph, value, type, autocomplete: "off", dir: "auto" }); f.append(i); return i; };
    const name = input("نام پروژه", p?.name), app = input("App ID", p?.app_id),
      cert = input(p ? "Certificate جدید (خالی = بدون تغییر)" : "App Certificate", "", "password");
    const on = el("input"); on.type = "checkbox"; on.checked = p ? p.enabled : true;
    const label = el("label", "sub"); label.append(on, " فعال");
    f.append(label, button("ذخیره", "", async () => {
      await api("voice_save", { id: p?.id, name: name.value, app_id: app.value, certificate: cert.value, enabled: on.checked });
      cert.value = "";
      await reload();
    }, note));
    return f;
  }

  function card(p, reload) {
    const c = el("div", "vi-card" + (p.is_default ? " vi-default" : "")), note = el("div", "sub"), box = el("div");
    const head = el("div", "vi-head");
    head.append(el("span", "vi-dot" + (p.enabled ? " on" : "")), el("b", "grow", p.name), el("span", "sub", p.is_default ? "پیش‌فرض" : p.enabled ? "فعال" : "غیرفعال"));
    const bar = el("div", "vi-bar");
    bar.append(
      button("تست اتصال", "g", () => testConnection(p.id, note), note),
      button("پیش‌فرض", "g", async () => { await api("voice_default", { id: p.id }); await reload(); }, note),
      button("ویرایش", "g", async () => box.replaceChildren(form(p, reload, note)), note),
      button("حذف", "r", async () => {
        if (note.dataset.sure !== "1") { note.dataset.sure = "1"; note.textContent = "برای حذف دوباره بزنید"; return; }
        await api("voice_delete", { id: p.id });
        await reload();
      }, note));
    c.append(head, bar, note, box);
    return c;
  }

  async function mount(main) {
    const root = el("section", "vi");
    main.append(root);
    const reload = async () => {
      const { projects } = await api("voice_list");
      const note = el("div", "sub"), box = el("div");
      root.replaceChildren(el("h2", "", "مدیریت زیرساخت صوتی"), ...projects.map((p) => card(p, reload)),
        button("＋ پروژه‌ی جدید", "", async () => box.replaceChildren(form(null, reload, note)), note), note, box);
    };
    // نسخه‌ی تست: علت خطا نمایش داده می‌شود
    try {
      await reload();
    } catch (e) {
      root.replaceChildren(el("h2", "", "مدیریت زیرساخت صوتی"), el("div", "sub", "بار نشد. کد خطا: " + (e.message || e)));
    }
  }
  globalThis.RoyalInfra = { mount };
})();
