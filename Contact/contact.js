const URL_CONTACT = "https://script.google.com/macros/s/AKfycbwhP21aN8DS81iK9Vk_HyA25CU6e5Tox3YDk9y_uLWOtu8vesPQYtfA9VyKZx0Nrn3Lbw/exec";
const aujourdhui = new Date().toLocaleDateString("sv");
document.querySelector('[name="naissance"]').max = aujourdhui;
document.querySelector('[name="date_rdv"]').min = aujourdhui;

document.querySelectorAll("form[data-type]").forEach((form, numero) => {
  const retour = form.querySelector('[role="status"]');
  form.elements.nom.addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/^\s+/, "").toLocaleUpperCase("fr");
  });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const captcha = form.querySelector('[name="g-recaptcha-response"]');
    if (!captcha || !captcha.value) {
      retour.textContent = "Veuillez valider le reCAPTCHA.";
      return;
    }
    const donnees = new URLSearchParams(new FormData(form));
    donnees.set("formulaire", form.dataset.type);
    const bouton = form.querySelector("button");
    bouton.disabled = true;
    retour.textContent = "Envoi en cours…";
    try {
      const res = await (await fetch(URL_CONTACT, { method: "POST", body: donnees })).json();
      retour.textContent = res.message;
      if (res.ok) form.reset();
        form.dispatchEvent(new Event("envoye"));
    } catch {
      retour.textContent = "Envoi non confirmé. Réessayez plus tard.";
    }
    grecaptcha.reset(numero);
    bouton.disabled = false;
  });
});
