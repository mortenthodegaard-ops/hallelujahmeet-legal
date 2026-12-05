(() => {
  const buttons = [...document.querySelectorAll("[data-language-button]")];
  const sections = [...document.querySelectorAll("[data-help-language]")];
  const search = document.querySelector("#help-search");
  const searchLabel = document.querySelector(".search-box .sr-only");
  const title = document.querySelector("#help-title");
  const status = document.querySelector("#search-status");
  if (!buttons.length || !sections.length || !search || !searchLabel || !title || !status) return;

  const copy = {
    en: { title: "Help & FAQ", placeholder: "Search for help", none: "No answers matched your search. Try another word or contact us." },
    nb: { title: "Hjelp og vanlige spørsmål", placeholder: "Søk etter hjelp", none: "Ingen svar passet med søket. Prøv et annet ord eller kontakt oss." }
  };

  let language = localStorage.getItem("hallelujahmeet-help-language");
  if (!copy[language]) language = /^(nb|nn|no)/i.test(navigator.language) ? "nb" : "en";

  function filter() {
    const active = sections.find((section) => section.dataset.helpLanguage === language);
    const needle = search.value.trim().toLocaleLowerCase(language);
    let visible = 0;
    active.querySelectorAll("details").forEach((item) => {
      const matches = !needle || item.textContent.toLocaleLowerCase(language).includes(needle);
      item.hidden = !matches;
      item.open = Boolean(needle && matches);
      if (matches) visible += 1;
    });
    active.querySelectorAll(".faq-group").forEach((group) => {
      group.hidden = ![...group.querySelectorAll("details")].some((item) => !item.hidden);
    });
    status.textContent = needle && visible === 0 ? copy[language].none : "";
  }

  function selectLanguage(next) {
    language = next;
    document.documentElement.lang = next === "nb" ? "nb" : "en";
    sections.forEach((section) => { section.hidden = section.dataset.helpLanguage !== next; });
    buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.languageButton === next)));
    title.textContent = copy[next].title;
    search.placeholder = copy[next].placeholder;
    searchLabel.textContent = copy[next].placeholder;
    localStorage.setItem("hallelujahmeet-help-language", next);
    filter();
  }

  buttons.forEach((button) => button.addEventListener("click", () => selectLanguage(button.dataset.languageButton)));
  search.addEventListener("input", filter);
  selectLanguage(language);
})();
