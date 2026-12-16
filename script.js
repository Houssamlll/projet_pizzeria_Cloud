// Compteur du panier : chaque clic sur "Ajouter" augmente le nombre
let total = 0;
const boutons = document.querySelectorAll(".carte button");

boutons.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    total++;
    document.getElementById("panier").textContent = "Panier : " + total;
  });
});

// Année automatique dans le pied de page
document.getElementById("annee").textContent = new Date().getFullYear();
