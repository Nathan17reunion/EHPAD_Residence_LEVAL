// Modifiez ces 3 actualités. Déposez vos photos sous les noms indiqués.
const actualites = [
  { image: "actu1.jpg", titre: "Mon site est en ligne", resume: "Une nouvelle étape commence.", suite: "J’y partagerai mes formations et mes projets." },
  { image: "actu2.jpg", titre: "Renforcement des compétences", resume: "La formation que je suis.", suite: "Décrivez ici ce que vous apprenez." },
  { image: "actu3.jpg", titre: "Recherche d’opportunités", resume: "Stage ou emploi en santé.", suite: "Précisez le poste, la ville et la date." },
];

const piste = document.getElementById("piste");
// Les cartes sont répétées pour que le défilement soit continu
for (let tour = 0; tour < 4; tour++) {
  for (const a of actualites) {
    const carte = document.createElement("article");
    carte.className = tour ? "carte copie" : "carte";
    carte.innerHTML = `<div class="image"></div><div><h3>${a.titre}</h3><p>${a.resume}</p><details><summary>Afficher plus</summary><p>${a.suite}</p></details></div>`;
    carte.querySelector(".image").style.backgroundImage = `url("${a.image}"), linear-gradient(135deg,#0fb5ae,#0b5c8a)`;
    piste.append(carte);
  }
}
