// Bouton de langue, commun à toutes les pages.
(function () {
  const SITE = "nathan17reunion.github.io";
  const LANGUES = [
    ["fr", "Français"], ["en", "English"], ["zh-CN", "中文"], ["hi", "हिन्दी"],
    ["es", "Español"], ["ar", "العربية"], ["bn", "বাংলা"], ["pt", "Português"],
  ];
  const nav = document.querySelector("nav");
  if (!nav) return;
  document.querySelectorAll("#langue").forEach((ancien) => ancien.remove());

  const menu = document.createElement("select");
  menu.id = "langue";
  menu.className = "notranslate";
  menu.setAttribute("aria-label", "Choisir la langue");
  menu.add(new Option("🌐 Langue", ""));
  menu.options[0].disabled = true;
  for (const [code, nom] of LANGUES) menu.add(new Option(nom, code));

  menu.addEventListener("change", () => {
    if (location.protocol === "file:") {
      alert("La traduction fonctionne seulement sur le site en ligne.");
      return;
    }
    const chemin = location.pathname;
    location.href = menu.value === "fr"
      ? "https://" + SITE + chemin
      : "https://" + SITE.replace(/-/g, "--").replace(/\./g, "-") + ".translate.goog" +
        chemin + "?_x_tr_sl=fr&_x_tr_tl=" + menu.value + "&_x_tr_hl=fr";
  });
  nav.append(menu);
})();

