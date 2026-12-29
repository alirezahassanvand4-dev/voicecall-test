try {
    var __s = JSON.parse(localStorage.getItem("vc") || "{}");
    document.documentElement.dataset.th = (__s.theme === undefined || __s.theme === null) ? "white" : ((__s.theme === "pink" || (__s.theme === "cosmos" && !(__s.grants || []).includes("cosmos"))) ? "white" : __s.theme);
}
catch (e) {
    document.documentElement.dataset.th = "white";
}
