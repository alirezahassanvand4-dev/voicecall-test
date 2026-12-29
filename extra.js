(function () {
    const H = document.documentElement, RM = matchMedia("(prefers-reduced-motion:reduce)");
    let CX = {};
    try {
        CX = JSON.parse(localStorage.getItem("vcx") || "{}");
    }
    catch (e) { }
    const sv = () => { try {
        localStorage.setItem("vcx", JSON.stringify(CX));
    }
    catch (e) { } };
    const weak = () => RM.matches || CX.low === 1 || (CX.low === undefined && ((navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 4) <= 2));
    const isC = () => H.dataset.th == "cosmos";
    const rnd = (a, b) => a + Math.random() * (b - a);
    const MSG = ["سیگنال ناشناخته‌ای از اعماق فضا دریافت شد.", "فرمانده، یک ایستگاه جدید شناسایی شد.", "به محدوده فضایی ROYAL خوش آمدید.", "یک پیام از کهکشان برای شما ارسال شده است.", "ارتباط با پایگاه مرکزی برقرار شد.", "یک مسافر ناشناس وارد مدار شده است.", "مدار پایدار است؛ مسیر امن است.", "یک سحابی جدید در برد حسگرها ظاهر شد."];
    const ALM = ["سلام زمینی!", "فقط عبور می‌کردم.", "ارتباط برقرار است."];
    const SHIP = '<svg viewBox="0 0 220 104" role="img" aria-label="سفینه حامل پیام"><defs><linearGradient id="hull" x1="0" y1="0" x2="0.15" y2="1"><stop stop-color="#f5f8ff"/><stop offset=".22" stop-color="#aebbd0"/><stop offset=".52" stop-color="#53647c"/><stop offset=".78" stop-color="#26364c"/><stop offset="1" stop-color="#101b2a"/></linearGradient><linearGradient id="wing" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#dce7f6"/><stop offset=".45" stop-color="#63758d"/><stop offset="1" stop-color="#17263a"/></linearGradient><linearGradient id="glass" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#f5ffff" stop-opacity=".95"/><stop offset=".3" stop-color="#74d9ee" stop-opacity=".72"/><stop offset="1" stop-color="#142b4b" stop-opacity=".95"/></linearGradient><linearGradient id="engine" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#78eaff" stop-opacity=".85"/><stop offset="1" stop-color="#d9fbff"/></linearGradient><filter id="glow"><feGaussianBlur stdDeviation="3"/></filter></defs><g opacity=".6" filter="url(#glow)"><path d="M10 54H66" stroke="#5ce6ff" stroke-width="13"/><path d="M10 54H66" stroke="#e9fdff" stroke-width="4"/></g><path d="M64 47 20 27 3 39 53 58 20 80 65 65Z" fill="url(#wing)" stroke="#d9e8f6" stroke-opacity=".45"/><path d="m153 47 47-20 16 12-50 19 33 22-45-15Z" fill="url(#wing)" stroke="#d9e8f6" stroke-opacity=".45"/><path d="m48 52 26-15 86 0 22 17-24 18H73Z" fill="url(#hull)" stroke="#e8f3ff" stroke-opacity=".65" stroke-width="1.4"/><path d="M72 48Q105 13 151 43L165 54 150 63H72Z" fill="url(#glass)" stroke="#d7fbff" stroke-width="1.2"/><path d="M86 45Q111 25 143 43" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="2"/><path d="M62 56H174M78 63h78" stroke="#dce8f7" stroke-opacity=".24"/><path d="m49 53-19-2 12-7 20 4m108 5 19-2-12-7-20 4" fill="none" stroke="#f1f6ff" stroke-opacity=".65"/><g fill="#6beaff"><circle cx="77" cy="67" r="2"/><circle cx="91" cy="69" r="1.5"/><circle cx="151" cy="66" r="2"/></g><g fill="#ffcf8b"><circle cx="58" cy="55" r="2"/><circle cx="164" cy="55" r="2"/></g><path d="M69 72 61 91 81 78m70-6 8 19-20-12" fill="#273a52" stroke="#9db0c8" stroke-width="1"/><path d="M91 72h39l-8 9h-23Z" fill="#15273c"/><path d="M92 81h28" stroke="#8aeaff" stroke-width="2" opacity=".8"/><path d="M8 54H55" stroke="url(#engine)" stroke-width="3"/><path d="M3 54H43" stroke="#dffcff" stroke-width="1" opacity=".9"/></g></svg>';
    const ALN = '<svg viewBox="0 0 60 70"><defs><radialGradient id="cag" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#d4ffee"/><stop offset=".6" stop-color="#7fdcc0"/><stop offset="1" stop-color="#2e8f86"/></radialGradient></defs><path d="M30 4C12 4 5 22 10 40c3 12 12 24 20 24s17-12 20-24C55 22 48 4 30 4z" fill="url(#cag)"/><path d="M11 30c6-4 12 0 16 8-4 6-14 4-16-8zM49 30c-6-4-12 0-16 8 4 6 14 4 16-8z" fill="#06101c"/><circle cx="19" cy="34" r="2" fill="#fff" fill-opacity=".8"/><circle cx="41" cy="34" r="2" fill="#fff" fill-opacity=".8"/><path d="M25 52q5 3 10 0" stroke="#145a58" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>';
    let bg, fx, tm, busy = 0, intro = 0, last = -1, AC;
    function mk() { if (bg)
        return; bg = document.createElement("div"); bg.id = "cosmos"; bg.innerHTML = '<i class="neb n1"></i><i class="neb n2"></i><i class="neb n3"></i><i class="dust"></i><i class="st"></i><i class="st s2"></i><i class="pl"></i><i class="mn"></i>'; document.body.prepend(bg); fx = document.createElement("div"); fx.id = "cfx"; document.body.append(fx); }
    function snd(k) { if (!CX.snd || (typeof R != "undefined" && R))
        return; try {
        AC = AC || new (window.AudioContext || window.webkitAudioContext)();
        const f = { ship: [180, 520, .5], msg: [660, 990, .18], tab: [420, 640, .1], pnl: [300, 500, .12] }[k], o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime;
        o.type = "sine";
        o.frequency.setValueAtTime(f[0], t);
        o.frequency.exponentialRampToValueAtTime(f[1], t + f[2]);
        g.gain.setValueAtTime(.0001, t);
        g.gain.exponentialRampToValueAtTime(.04, t + .03);
        g.gain.exponentialRampToValueAtTime(.0001, t + f[2] + .1);
        o.connect(g);
        g.connect(AC.destination);
        o.start(t);
        o.stop(t + f[2] + .15);
    }
    catch (e) { } }
    function add(cls, html, st) { const e = document.createElement("div"); e.className = cls; if (html)
        e.innerHTML = html; if (st)
        e.style.cssText = st; fx.append(e); return e; }
    function fin(e, a, cb) { const f = () => { e.remove(); cb && cb(); }; a.onfinish = f; a.oncancel = f; }
    function ship(msg, cb) {
        const vw = innerWidth, small = weak(), d = msg ? (small ? 8200 : 11200) : (small ? 6200 : 8200);
        const lane = rnd(10, 36), shipW = rnd(132, 174), e = add("cship", SHIP, "top:" + lane + "vh;width:" + shipW + "px;margin-left:-" + (shipW / 2) + "px");
        const half = vw / 2 + 190, dir = Math.random() < .5 ? 1 : -1, tilt = dir > 0 ? 2 : -2;
        e.style.opacity = msg ? "1" : ".9";
        e.style.setProperty("--flight-tilt", tilt + "deg");
        snd("ship");
        if (msg) {
            let m;
            do {
                m = Math.random() * MSG.length | 0;
            } while (m === last);
            last = m;
            const h = document.createElement("div");
            h.className = "cholo";
            h.innerHTML = '<span class="cholo-kicker"><i></i> پیام دریافتی · ROYAL NETWORK</span><b>ROYAL</b><span class="cholo-text">' + MSG[m] + '</span><span class="cholo-foot">SECURE TRANSMISSION <i>✦</i></span>';
            e.append(h);
            h.animate({ opacity: [0, 0, 1, 1, 0, 0], transform: ["translate(-50%,-5px)", "translate(-50%,-5px)", "translate(-50%,0)", "translate(-50%,0)", "translate(-50%,4px)", "translate(-50%,4px)"] }, { duration: d, offsets: [0, .28, .36, .68, .76, 1] });
            setTimeout(() => snd("msg"), d * .36);
        }
        const from = -dir * half, to = dir * half;
        const a = e.animate({ transform: [`translate3d(${from}px,0,0) rotate(${tilt}deg)`, `translate3d(${from * .34}px,-7px,0) rotate(${tilt * .45}deg)`, `translate3d(${to * .34}px,5px,0) rotate(${tilt * .45}deg)`, `translate3d(${to}px,0,0) rotate(${tilt}deg)`] }, { duration: d, easing: "cubic-bezier(.42,0,.58,1)" });
        fin(e, a, cb);
    }
    function meteors(cb) { const n = weak() ? 1 : 3; let k = 0; for (let i = 0; i < n; i++) {
        const e = add("cmet", "", "left:" + rnd(35, 95) + "vw;top:" + rnd(2, 35) + "vh");
        const a = e.animate({ transform: ["rotate(150deg) translateX(0)", "rotate(150deg) translateX(520px)"], opacity: [0, 1, 0] }, { duration: rnd(800, 1200), delay: i * rnd(250, 500), easing: "ease-in" });
        fin(e, a, () => { if (++k == n)
            cb(); });
    } }
    function alien(cb) { const m = Math.random() < .5, e = add("cal", ALN + (m ? "<em>" + ALM[Math.random() * 3 | 0] + "</em>" : "")); const a = e.animate({ transform: ["translateX(70px) rotate(8deg)", "translateX(0) rotate(-4deg)", "translateX(0) rotate(-4deg)", "translateX(70px) rotate(8deg)"], offset: [0, .2, .8, 1] }, { duration: 3400, easing: "ease-in-out" }); fin(e, a, cb); }
    function planet(cb) { const p = bg.querySelector(".pl"); p.classList.add("pu"); setTimeout(() => { p.classList.remove("pu"); cb(); }, 2700); }
    function signal(cb) { const e = add("csg", "سیگنال ناشناخته دریافت شد"); snd("msg"); const a = e.animate({ opacity: [0, 1, 1, 0] }, { duration: 3200, offsets: [0, .12, .8, 1] }); fin(e, a, cb); }
    function flash(cb) { const e = add("cfl", "", "left:" + rnd(10, 85) + "vw;top:" + rnd(6, 50) + "vh"); const a = e.animate({ opacity: [0, .8, 0], transform: ["scale(.2)", "scale(1)", "scale(1.6)"] }, { duration: 1300 }); fin(e, a, cb); }
    function wave() { if (weak())
        return; const e = add("cwv"); snd("tab"); const a = e.animate({ opacity: [.7, 0], transform: ["scale(.1)", "scale(1.6)"] }, { duration: 800, easing: "ease-out" }); fin(e, a); }
    function evt() {
        const r = Math.random(), w = weak(), d = () => { busy = 0; };
        busy = 1;
        if (r < .4)
            ship(1, d);
        else if (r < .55)
            ship(0, d);
        else if (r < .7)
            meteors(d);
        else if (r < .8 && !w)
            alien(d);
        else if (r < .88)
            planet(d);
        else if (r < .95)
            signal(d);
        else
            flash(d);
    }
    function sched(first) { clearTimeout(tm); if (!isC())
        return; const w = weak(); tm = setTimeout(() => { if (!document.hidden && !busy && !intro && isC() && !(typeof R != "undefined" && R))
        evt(); sched(); }, first ? 9000 : (w ? 70000 : 26000) + Math.random() * (w ? 60000 : 34000)); }
    function playIntro() {
        if (RM.matches || intro)
            return;
        intro = 1;
        const o = document.createElement("div");
        o.id = "cintro";
        o.innerHTML = '<div class="ci-s"></div><div class="ci-l"><b>ROYAL</b><span>COSMOS</span></div><div class="ci-k">برای رد کردن لمس کنید</div>';
        document.body.append(o);
        const S = o.querySelector(".ci-s"), Lg = o.querySelector(".ci-l");
        let done = 0;
        const end = () => { if (done)
            return; done = 1; intro = 0; const a = o.animate({ opacity: [1, 0] }, { duration: 350 }); a.onfinish = () => o.remove(); setTimeout(() => o.remove(), 600); sched(1); };
        o.onclick = end;
        S.animate({ opacity: [0, 1] }, { duration: 700, delay: 300, fill: "forwards" });
        const sh = document.createElement("div");
        sh.className = "cship";
        sh.style.cssText = "top:38%;opacity:0";
        sh.innerHTML = SHIP;
        o.append(sh);
        sh.animate({ transform: ["translateX(-70vw)", "translateX(70vw)"], opacity: [1, 1] }, { duration: 1300, delay: 700, fill: "both", easing: "ease-in-out" });
        snd("ship");
        const w = document.createElement("div");
        w.className = "cwv";
        w.style.top = "50%";
        o.append(w);
        w.animate({ opacity: [.8, 0], transform: ["scale(.1)", "scale(2)"] }, { duration: 1000, delay: 1500, fill: "both", easing: "ease-out" });
        Lg.animate({ opacity: [0, 1, 1], transform: ["scale(.9)", "scale(1)", "scale(1.03)"], offset: [0, .3, 1] }, { duration: 1000, delay: 1700, fill: "forwards" });
        setTimeout(end, 3000);
    }
    function apply(old) { const c = isC(); H.classList.toggle("cl", weak()); if (c) {
        mk();
        if (old !== undefined && old != "cosmos" && old !== null)
            playIntro();
        else
            sched(1);
    }
    else {
        clearTimeout(tm);
        busy = 0;
        if (fx)
            fx.innerHTML = "";
        const i = document.getElementById("cintro");
        if (i)
            i.remove();
        intro = 0;
    } }
    new MutationObserver(m => apply(m[0].oldValue)).observe(H, { attributes: true, attributeFilter: ["data-th"], attributeOldValue: true });
    document.addEventListener("visibilitychange", () => H.classList.toggle("cz", document.hidden));
    const g0 = window.go;
    if (typeof g0 == "function")
        window.go = function (t) { g0.apply(this, arguments); if (isC()) {
            wave();
            if (t == "game" && !weak() && !busy && Math.random() < .35) {
                busy = 1;
                setTimeout(() => alien(() => { busy = 0; }), 700);
            }
        } };
    window.cosT = function (k) { if (k == "snd")
        CX.snd = CX.snd ? 0 : 1;
    else
        CX.low = weak() ? 0 : 1; sv(); H.classList.toggle("cl", weak()); const w = document.getElementById("thw"); if (w && typeof thHtml == "function")
        w.innerHTML = thHtml(); };
    window.cosUI = function () { const r = (l, on, k) => `<div class="li"><span>${l}</span><div class="tg ${on ? "on" : ""}" onclick="cosT('${k}')"></div></div>`; return `<div style="margin-top:10px">${r("صداهای فضایی", CX.snd, "snd")}${r("حالت کم‌مصرف", weak(), "low")}</div>`; };
    apply();
})();
