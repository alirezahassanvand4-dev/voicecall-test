// ROYAL Voice Manager: انتخاب Adapter براساس پاسخ سرور
(() => {
  const adapters = {};
  globalThis.RoyalVoice = {
    register: (name, factory) => (adapters[name] = factory),
    create(provider, opts) {
      if (!adapters[provider]) throw new Error("unknown_provider: " + provider);
      return adapters[provider](opts);
    },
  };
})();
