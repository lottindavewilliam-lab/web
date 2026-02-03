let compteur = 0;

const affichage = document.getElementById("count");
const plu = document.getElementById("plus");
const moin = document.getElementById("moins");

plu.addEventListener("click", () => {
  compteur+=3;
  affichage.textContent = compteur;
})

moin.addEventListener("click", () => {
  compteur-=3;
  affichage.textContent = compteur;
})