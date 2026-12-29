// رابطی هم‌شکل Room لایوکیت (فقط بخش‌هایی که برنامه استفاده می‌کند)
(() => {
  function wrap(t, kind) {
    const ms = t.getMediaStreamTrack();
    let els = [];
    return {
      kind, mediaStreamTrack: ms,
      attach(el) {
        el ||= document.createElement(kind);
        el.autoplay = true; el.playsInline = true;
        el.srcObject = new MediaStream([ms]);
        els.push(el); el.play?.()?.catch(() => {});
        return el;
      },
      detach(el) { const out = el ? [el] : els; out.forEach((e) => (e.srcObject = null)); els = els.filter((e) => !out.includes(e)); return el || out; },
    };
  }

  function agoraRoom({ first, fetchToken, events: E, name, cfg }) {
    const handlers = {}, people = new Map(), tracks = new Map();
    let bus = null, current = first, micOn = false, micMade = false, pending = first;
    const emit = (ev, ...a) => handlers[ev]?.forEach((f) => f(...a));
    const token = async () => { const t = pending || (await fetchToken()); pending = null; return (current = t); };

    const person = (id, info) => {
      let p = people.get(id);
      const isNew = !p;
      if (isNew) people.set(id, (p = { identity: id, name: "", metadata: "{}" }));
      if (info?.name) p.name = info.name;
      if (info?.role) p.metadata = JSON.stringify({ role: info.role });
      if (isNew) emit(E.ParticipantConnected, p);
      return p;
    };
    const drop = (id) => { const p = people.get(id); if (p) { people.delete(id); emit(E.ParticipantDisconnected, p); } };

    function onVoice(ev, d) {
      if (ev === "leave") drop(d.id);
      else if (ev === "track") {
        const kind = d.type === "audio" ? "audio" : "video", tr = wrap(d.track, kind), p = person(d.id);
        tracks.set(d.id + kind, tr);
        emit(E.TrackSubscribed, tr, { kind, track: tr }, p);
      } else if (ev === "untrack") {
        const kind = d.type === "audio" ? "audio" : "video", tr = tracks.get(d.id + kind);
        if (tr) { tracks.delete(d.id + kind); emit(E.TrackUnsubscribed, tr, { kind }, person(d.id)); }
      } else if (ev === "speaking") emit(E.ActiveSpeakersChanged, d.map((identity) => ({ identity })));
      else if (ev === "quality") emit(E.ConnectionQualityChanged, (lp.connectionQuality = d.up <= 1 ? "excellent" : d.up === 2 ? "good" : "poor"), lp);
      else if (ev === "state") {
        if (d.state === "RECONNECTING") emit(E.Reconnecting);
        if (d.state === "CONNECTED" && room.state === "reconnecting") emit(E.Reconnected);
        room.state = d.state === "RECONNECTING" ? "reconnecting" : d.state === "DISCONNECTED" ? "disconnected" : "connected";
      } else if (ev === "ended") room.disconnect().then(() => emit(E.Disconnected, 4));
    }

    function onBus({ from, role, d }) {
      if (from === first.account || (d._to && d._to !== first.account)) return;
      if (d.t === "_hi") {
        person(from, { name: d.name, role });
        if (!d.reply) bus.send({ t: "_hi", name, reply: 1, _to: from }).catch(() => {});
        return;
      }
      emit(E.DataReceived, new TextEncoder().encode(JSON.stringify(d)), person(from, { role }));
    }

    const voice = globalThis.RoyalVoice.create("agora", { fetchToken: token, on: onVoice, autoPlay: false });
    const mic = async (on) => { await voice.setMic(on); micMade ||= on; micOn = on; lp.isMicrophoneEnabled = on; };

    const lp = {
      identity: first.account, isMicrophoneEnabled: false, connectionQuality: "good",
      setMicrophoneEnabled: mic,
      getTrackPublication: (s) => (s === "microphone" && micMade ? { isMuted: !micOn, track: { mute: () => mic(false), unmute: () => mic(true) } } : undefined),
      async setCameraEnabled(on) {
        const t = await voice.setCamera(on);
        if (on && t) { const tr = wrap(t, "video"); tracks.set("me", tr); emit(E.LocalTrackPublished, { kind: "video", track: tr }); }
        else if (!on) emit(E.LocalTrackUnpublished, { kind: "video" });
      },
      publishData(bytes, opts = {}) {
        const d = JSON.parse(new TextDecoder().decode(bytes)), to = opts.destinationIdentities;
        const list = to ? to.map((x) => ({ ...d, _to: x })) : [d];
        return Promise.all(list.map((m) => bus.send(m)));
      },
    };

    const room = {
      state: "disconnected", localParticipant: lp, remoteParticipants: people,
      on(ev, f) { (handlers[ev] ||= []).push(f); return room; },
      startAudio: async () => {},
      async connect() {
        const { createRoomBus } = await import(new URL("room-bus.js", location.href).href);
        const client = globalThis.supabase.createClient(cfg.url, cfg.key, { auth: { persistSession: false, autoRefreshToken: false } });
        bus = createRoomBus({ client, url: cfg.url, anonKey: cfg.key, topic: first.bus_topic, onMessage: onBus,
          token: async () => (current.issued + current.expires_in * 1000 - Date.now() > 30000 ? current : await refresh()).bus_token });
        first.issued ||= Date.now();
        await bus.connect();
        await voice.connect();
        room.state = "connected";
        await bus.send({ t: "_hi", name });
      },
      async disconnect() { room.state = "disconnected"; await voice.disconnect(); await bus?.disconnect(); people.clear(); },
    };
    async function refresh() { const t = await fetchToken(); t.issued = Date.now(); return (current = t); }
    return room;
  }
  globalThis.RoyalVoice.agoraRoom = agoraRoom;
})();
