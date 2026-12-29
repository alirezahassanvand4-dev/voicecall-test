// ROYAL Voice Engine: Agora (فقط صدا و تصویر؛ پیام‌ها جدا هستند)
(() => {
  const SDK = "https://download.agora.io/sdk/release/AgoraRTC_N-4.24.8.js";
  let loading = null;
  function loadSDK() {
    if (globalThis.AgoraRTC) return Promise.resolve();
    return (loading ||= new Promise((ok, no) => {
      const s = document.createElement("script");
      s.src = SDK;
      s.onload = ok;
      s.onerror = () => { s.remove(); loading = null; no(new Error("sdk_load_failed")); };
      document.head.append(s);
    }));
  }

  // fetchToken(): پاسخ تازه از سرور { app_id, channel, account, token }
  function create({ fetchToken, on = () => {}, autoPlay = true }) {
    let client = null, mic = null, cam = null, micBusy = Promise.resolve(), camBusy = Promise.resolve(), closed = false;
    const users = new Map(), volumes = new Map();

    const applyVolume = (id) => users.get(id)?.audioTrack?.setVolume(volumes.get(id) ?? 100);

    async function renew() {
      try {
        const t = await fetchToken();
        if (!closed) await client.renewToken(t.token);
      } catch (e) {
        on("error", { code: e.message || "renew_failed", stage: "renew" });
      }
    }

    function wire() {
      client.on("user-joined", (u) => { const id = String(u.uid); users.set(id, u); on("join", { id }); });
      client.on("user-left", (u) => { const id = String(u.uid); users.delete(id); on("leave", { id }); });
      client.on("user-published", async (u, type) => {
        try {
          await client.subscribe(u, type);
          const id = String(u.uid);
          users.set(id, u);
          if (type === "audio") { applyVolume(id); if (autoPlay) u.audioTrack.play(); }
          on("track", { id, type, track: type === "audio" ? u.audioTrack : u.videoTrack });
        } catch (e) {
          on("error", { code: e.code || e.message, stage: "subscribe" });
        }
      });
      client.on("user-unpublished", (u, type) => on("untrack", { id: String(u.uid), type }));
      client.on("connection-state-change", (state, prev, reason) => on("state", { state, reason }));
      client.on("token-privilege-will-expire", renew);
      client.on("token-privilege-did-expire", () => on("ended", { reason: "token_expired" }));
      client.on("network-quality", (q) => on("quality", { up: q.uplinkNetworkQuality, down: q.downlinkNetworkQuality }));
      client.on("volume-indicator", (list) => on("speaking", list.filter((v) => v.level > 5).map((v) => String(v.uid))));
    }

    async function connect() {
      closed = false;
      const [t] = await Promise.all([fetchToken(), loadSDK()]);
      client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
      wire();
      await client.join(t.app_id, t.channel, t.token, t.account ?? null);
      if (closed) return client.leave();
      client.enableAudioVolumeIndicator();
    }

    // کلیک‌های پشت‌سرهم به ترتیب اجرا می‌شوند
    function setMic(enabled) {
      const run = async () => {
        if (closed || !client) return;
        if (!mic) {
          if (!enabled) return;
          const track = await AgoraRTC.createMicrophoneAudioTrack({ encoderConfig: "speech_standard", AEC: true, ANS: true, AGC: true });
          if (closed) return track.close();
          try { await client.publish(track); } catch (e) { track.close(); throw e; }
          mic = track;
        } else await mic.setMuted(!enabled);
      };
      return (micBusy = micBusy.then(run, run));
    }

    function setCamera(enabled) {
      const run = async () => {
        if (closed || !client) return null;
        if (enabled && !cam) {
          const track = await AgoraRTC.createCameraVideoTrack({ encoderConfig: "360p_1" });
          if (closed) return track.close();
          try { await client.publish(track); } catch (e) { track.close(); throw e; }
          cam = track;
        } else if (!enabled && cam) {
          await client.unpublish(cam);
          cam.close();
          cam = null;
        }
        return cam;
      };
      return (camBusy = camBusy.then(run, run));
    }

    function setVolume(id, percent) {
      volumes.set(id, Math.max(0, Math.min(200, percent)));
      applyVolume(id);
    }

    async function disconnect() {
      closed = true;
      mic?.close();
      cam?.close();
      mic = cam = null;
      users.clear();
      const c = client;
      client = null;
      if (c) { c.removeAllListeners(); await c.leave(); }
    }

    return {
      provider: "agora",
      capabilities: { audio: "native", camera: "native", data: "none", serverRoles: "none", serverKick: "none" },
      connect, disconnect, setMic, setCamera, setVolume,
      renewToken: renew,
      participants: () => [...users.keys()],
    };
  }

  globalThis.RoyalVoice.register("agora", create);
})();
