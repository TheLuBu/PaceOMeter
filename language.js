"use strict";

(() => {
  const button = document.querySelector("#language-switch");
  const code = button.querySelector(".language-code");
  const internalLinks = document.querySelectorAll('a[href^="./"]');
  const texts = Array.from(document.querySelectorAll("[data-en]"), node => ({
    node, de: node.textContent, en: node.dataset.en
  }));
  const labels = Array.from(document.querySelectorAll("[data-en-label]"), node => ({
    node, de: node.getAttribute("aria-label"), en: node.dataset.enLabel
  }));

  function preferredLanguage() {
    const override = new URLSearchParams(location.hash.slice(1)).get("lang");
    if (override === "de" || override === "en") return override;
    const preferences = navigator.languages?.length ? navigator.languages : [navigator.language];
    const languages = preferences.filter(Boolean).map(tag => tag.toLowerCase().split("-")[0]);
    return languages.find(lang => lang === "de" || lang === "en") || (languages.length ? "en" : "de");
  }

  function applyLanguage() {
    const lang = preferredLanguage();
    document.documentElement.lang = lang;
    for (const entry of texts) entry.node.textContent = entry[lang];
    for (const entry of labels) entry.node.setAttribute("aria-label", entry[lang]);
    code.textContent = lang.toUpperCase();
    button.title = lang === "de" ? "Zu Englisch wechseln" : "Switch to German";
    button.setAttribute("aria-label", code.textContent + " – " + button.title);
    button.hidden = false;
    for (const link of internalLinks) {
      link.hash = location.hash === "#lang=" + lang ? location.hash : "";
    }
    document.dispatchEvent(new Event("languagechange"));
  }

  button.addEventListener("click", () => {
    location.hash = document.documentElement.lang === "de" ? "lang=en" : "lang=de";
  });
  window.addEventListener("hashchange", applyLanguage);
  window.addEventListener("languagechange", applyLanguage);
  applyLanguage();
})();
