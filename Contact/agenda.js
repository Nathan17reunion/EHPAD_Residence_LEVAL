(function () {
  const form = document.querySelector('form[data-type="Rendez-vous"]');
  const zone = document.getElementById("agenda");

  async function charger() {
    zone.textContent = "Chargement des disponibilités…";
    form.elements.date_rdv.value = form.elements.heure_rdv.value = "";
    let creneaux;
    try {
      creneaux = await (await fetch(URL_CONTACT)).json();
    } catch {
      zone.textContent = "Agenda indisponible pour le moment.";
      return;
    }
    zone.textContent = "";
    for (let j = 1; j <= 7; j++) {
      const jour = new Date();
      jour.setDate(jour.getDate() + j);
      const date = jour.toLocaleDateString("sv");
      const colonne = document.createElement("div");
      const titre = document.createElement("strong");
      titre.textContent = jour.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" });
      colonne.append(titre);
      for (let h = 8; h < 18; h++) {
        const c = creneaux.find((x) => x.date === date && x.heure === h);
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = h + " h";
        b.disabled = !c || c.statut !== "libre";
        if (c && c.statut === "réservé") b.className = "pris";
        b.addEventListener("click", () => {
          zone.querySelectorAll(".choisi").forEach((x) => x.classList.remove("choisi"));
          b.classList.add("choisi");
          form.elements.date_rdv.value = date;
          form.elements.heure_rdv.value = h;
        });
        colonne.append(b);
      }
      zone.append(colonne);
    }
  }
  form.addEventListener("envoye", charger);
  charger();
})();
