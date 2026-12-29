const URL_SCRIPT = "https://script.google.com/macros/s/AKfycbw4unb21H6ISvNr6Lrc4lT_2RW2rr7LtX0VA5ZK31H4KL7JFtqW_aghEDZs_O-HFrNr/exec";
const form = document.getElementById("opp");
const retour = document.getElementById("retour");

// Nom en MAJUSCULES, prénom avec initiales, sans espace au début
form.nom.addEventListener("input", (e) => {
  e.target.value = e.target.value.replace(/^\s+/, "").toLocaleUpperCase("fr");
});
form.prenom.addEventListener("change", (e) => {
  e.target.value = e.target.value.trim().toLocaleLowerCase("fr")
    .replace(/(^|[\s-])\p{L}/gu, (l) => l.toLocaleUpperCase("fr"));
});
form.telephone.addEventListener("input", (e) => {
  e.target.value = e.target.value.replace(/\D/g, "");
});
form.email.addEventListener("input", (e) => {
  const ok = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(e.target.value);
  e.target.setCustomValidity(ok ? "" : "Adresse attendue : nom@domaine.fr");
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!window.grecaptcha || !grecaptcha.getResponse()) {
    retour.textContent = "Veuillez valider le reCAPTCHA.";
    return;
  }
  const bouton = form.querySelector("button");
  bouton.disabled = true;
  retour.textContent = "Envoi en cours…";
  try {
    const rep = await fetch(URL_SCRIPT, { method: "POST", body: new URLSearchParams(new FormData(form)) });
    const res = await rep.json();
    retour.textContent = res.message;
    if (res.ok) form.reset();
  } catch {
    retour.textContent = "Envoi non confirmé. Réessayez plus tard.";
  }
  grecaptcha.reset();
  bouton.disabled = false;
});
