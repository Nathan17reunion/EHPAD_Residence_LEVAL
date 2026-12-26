// Bouton de langue, commun à toutes les pages.
// Pour ajouter une langue, ajoutez une ligne [code, nom].
(function () {
  const LANGUES = [
    ["fr", "Français"], ["en", "English"], ["zh-CN", "中文"], ["hi", "हिन्दी"],
    ["es", "Español"], ["ar", "العربية"], ["bn", "বাংলা"], ["pt", "Português"],
  ];
  const nav = document.querySelector("nav");
  // Pas de bouton sur la version déjà traduite par Google
  if (!nav || location.hostname.endsWith("translate.goog")) return;

  const menu = document.createElement("select");
  menu.id = "langue";
  menu.className = "notranslate";
  menu.setAttribute("aria-label", "Choisir la langue");
  menu.add(new Option("🌐 Langue", ""));
  menu.options[0].disabled = true;
  for (const [code, nom] of LANGUES) menu.add(new Option(nom, code));

  menu.addEventListener("change", () => {
    if (menu.value === "fr") return;
    location.href = "https://translate.google.com/translate?sl=fr&tl=" +
      menu.value + "&u=" + encodeURIComponent(location.href);
  });
  nav.append(menu);
})();
