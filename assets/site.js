// Language switch (English default) and store wiring from config.js.
(function () {
  const KEY = "pcc-lang";
  // Storage can be blocked (private mode, embedded view); the page must still work.
  const store = (area, k, v) => {
    try { return v === undefined ? window[area].getItem(k) : window[area].setItem(k, v); } catch (e) { return null; }
  };
  const saved = store("localStorage", KEY);
  const lang = saved || ((navigator.language || "").toLowerCase().startsWith("vi") ? "vi" : "en");
  document.documentElement.lang = lang;

  function applyLang(l) {
    document.documentElement.lang = l;
    store("localStorage", KEY, l);
    document.querySelectorAll("img[data-src-en]").forEach((img) => {
      img.src = img.dataset["src" + (l === "vi" ? "Vi" : "En")];
    });
    const sel = document.getElementById("lang");
    if (sel) sel.value = l;
    const t = document.querySelector("title[data-en]");
    if (t) document.title = t.dataset[l];
  }

  document.addEventListener("DOMContentLoaded", () => {
    const S = window.SITE || { checkout: {} };
    applyLang(document.documentElement.lang);
    const sel = document.getElementById("lang");
    if (sel) sel.addEventListener("change", () => applyLang(sel.value));

    // Buy buttons: a link when configured, otherwise the "checkout is being set up" note.
    document.querySelectorAll("[data-buy]").forEach((box) => {
      const url = (S.checkout || {})[box.dataset.buy];
      box.querySelector(".btn").hidden = !url;
      box.querySelector(".soon").hidden = !!url;
      if (url) box.querySelector(".btn").href = url;
    });

    // Contact: support email (or the general one for data-inbox="general")
    // when set, otherwise GitHub issues.
    document.querySelectorAll("[data-contact]").forEach((el) => {
      const email = (el.dataset.inbox === "general" && S.contact_email) || S.support_email;
      if (email) {
        el.href = "mailto:" + email;
        if (el.dataset.contact === "text") el.textContent = email;
      } else {
        el.href = S.issues;
        if (el.dataset.contact === "text") el.textContent = S.issues.replace("https://", "");
      }
    });

    const y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  });
})();
