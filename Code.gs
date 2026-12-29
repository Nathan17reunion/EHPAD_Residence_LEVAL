// À coller dans Google Sheets > Extensions > Apps Script (PAS sur GitHub)
const MON_EMAIL = "jrayan.mitantsoanyhaja@gmail.com";

function doPost(e) {
  const d = e.parameter;
  const v = (c, max) => String(d[c] || "").trim().slice(0, max);
  if (d.site_web) return reponse(false, "Envoi refusé.");

  const secret = PropertiesService.getScriptProperties().getProperty("RECAPTCHA_SECRET");
  const test = JSON.parse(UrlFetchApp.fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "post",
    payload: { secret: secret, response: v("g-recaptcha-response", 4000) }
  }).getContentText());
  if (!test.success) return reponse(false, "reCAPTCHA non validé.");

  const email = v("email", 100), tel = v("telephone", 10);
  const prenom = v("prenom", 50), nom = v("nom", 50).toUpperCase(), message = v("message", 3000);
  if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(email) ||
      !/^0\d{9}$/.test(tel) || !prenom || !nom || !message) {
    return reponse(false, "Vérifiez les champs du formulaire.");
  }

  // Anti-abus : un envoi par adresse toutes les 10 minutes
  const cache = CacheService.getScriptCache();
  if (cache.get(email)) return reponse(false, "Message déjà reçu. Réessayez plus tard.");
  cache.put(email, "1", 600);

  // Empêche qu'une saisie soit lue comme une formule par Sheets
  const sur = (t) => /^[=+\-@]/.test(t) ? "'" + t : t;
  const ligne = [v("civilite", 5), prenom, nom, email, v("indicatif", 5), tel,
    v("structure", 100), v("type", 20), message];
  const feuille = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (feuille.getLastRow() === 0) {
    feuille.appendRow(["Date", "Civilité", "Prénom", "Nom", "E-mail", "Indicatif", "Téléphone", "Structure", "Type", "Message"]);
  }
  feuille.appendRow([new Date()].concat(ligne.map(sur)));
  feuille.getRange(feuille.getLastRow(), 6, 1, 2).setNumberFormat("@").setValues([[ligne[4], tel]]);

  MailApp.sendEmail({ to: MON_EMAIL, replyTo: email, subject: "Nouvelle opportunité", body: ligne.join("\n") });
  MailApp.sendEmail(email, "Votre message a bien été reçu",
    "Bonjour,\n\nMerci pour votre proposition. Je l’ai bien reçue et je reviendrai vers vous rapidement.\n\nCordialement,\nJonathan Mitantsoa");
  return reponse(true, "Merci, votre message a bien été envoyé.");
}

function reponse(ok, message) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok, message: message }))
    .setMimeType(ContentService.MimeType.JSON);
}
