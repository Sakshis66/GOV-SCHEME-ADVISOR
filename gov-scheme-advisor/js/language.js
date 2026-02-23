function loadLanguage(lang) {
  fetch(`languages/${lang}.json`)
    .then(res => res.json())
    .then(data => {
      document.querySelectorAll("[data-key]").forEach(el => {
        const key = el.getAttribute("data-key");
        el.textContent = data[key];
      });
      localStorage.setItem("language", lang);
    });
}

// Load saved language or English
const savedLang = localStorage.getItem("language") || "en";
loadLanguage(savedLang);
