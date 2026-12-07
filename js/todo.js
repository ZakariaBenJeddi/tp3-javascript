// TP3 · Partie B : la liste de tâches
"use strict";

document.addEventListener("DOMContentLoaded", async () => {
  const utilisateur = sessionStorage.getItem("utilisateur");

  // Empêche l'accès à la page sans connexion.
  if (!utilisateur) {
    window.location.replace("login.html");
    return;
  }

  const bienvenue = document.getElementById("bienvenue");
  const lienDeconnexion = document.getElementById("deconnexion");
  const formulaire = document.getElementById("form-tache");
  const champNouvelleTache = document.getElementById("nouvelle-tache");
  const liste = document.getElementById("liste");
  const message = document.getElementById("message");
  const compteur = document.getElementById("compteur");
  const chargement = document.getElementById("chargement");
  const boutonsFiltres = document.querySelectorAll(".filtre");

  bienvenue.textContent = `Bonjour ${utilisateur} !`;
  let taches = [];
  let filtreActif = "toutes";

  // Le JSON sert de données initiales. Les modifications sont conservées
  // dans localStorage car une page web ne peut pas modifier directement un fichier JSON.
  try {
    const sauvegarde = localStorage.getItem("mesTaches");
    if (sauvegarde !== null) {
      taches = JSON.parse(sauvegarde);
      if (!Array.isArray(taches)) throw new Error("Format de sauvegarde invalide");
    } else {
      const reponse = await fetch("taches.json");
      if (!reponse.ok) throw new Error(`Erreur HTTP ${reponse.status}`);
      taches = await reponse.json();
      if (!Array.isArray(taches)) throw new Error("Le fichier JSON doit contenir un tableau");
      sauvegarderTaches();
    }
    chargement.hidden = true;
    afficherTaches();
  } catch (erreur) {
    chargement.textContent = "Impossible de charger les tâches. Lancez le projet avec un serveur local.";
    console.error("Chargement des tâches :", erreur);
  }

  function sauvegarderTaches() {
    localStorage.setItem("mesTaches", JSON.stringify(taches));
  }

  function afficherTaches() {
    liste.replaceChildren();

    const tachesFiltrees = taches
      .map((tache, index) => ({ ...tache, index }))
      .filter(({ terminee }) => {
        if (filtreActif === "afaire") return !terminee;
        if (filtreActif === "terminees") return terminee;
        return true;
      });

    if (tachesFiltrees.length === 0) {
      const elementVide = document.createElement("li");
      elementVide.textContent = "Aucune tâche dans cette catégorie.";
      liste.appendChild(elementVide);
    }

    tachesFiltrees.forEach((tache) => {
      const item = document.createElement("li");
      if (tache.terminee) item.classList.add("terminee");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = Boolean(tache.terminee);
      checkbox.setAttribute("aria-label", `Marquer « ${tache.texte} » comme terminée`);
      checkbox.addEventListener("change", () => {
        taches[tache.index].terminee = checkbox.checked;
        sauvegarderTaches();
        afficherTaches();
      });

      const texte = document.createElement("span");
      texte.textContent = tache.texte;

      item.append(checkbox, texte);
      liste.appendChild(item);
    });

    const restantes = taches.filter((tache) => !tache.terminee).length;
    compteur.textContent = `${restantes} tâche${restantes > 1 ? "s" : ""} restante${restantes > 1 ? "s" : ""} sur ${taches.length}`;
  }

  formulaire.addEventListener("submit", (event) => {
    event.preventDefault();
    const texte = champNouvelleTache.value.trim();

    if (!texte) {
      message.textContent = "Veuillez saisir une tâche.";
      message.classList.add("erreur");
      champNouvelleTache.focus();
      return;
    }

    taches.push({ texte, terminee: false });
    sauvegarderTaches();
    filtreActif = "toutes";
    actualiserFiltres();
    afficherTaches();
    champNouvelleTache.value = "";
    message.classList.remove("erreur");
    message.textContent = "Tâche ajoutée avec succès.";
    champNouvelleTache.focus();
  });

  function actualiserFiltres() {
    boutonsFiltres.forEach((bouton) => {
      const actif = bouton.dataset.filtre === filtreActif;
      bouton.classList.toggle("actif", actif);
      bouton.setAttribute("aria-pressed", String(actif));
    });
  }

  boutonsFiltres.forEach((bouton) => {
    bouton.addEventListener("click", () => {
      filtreActif = bouton.dataset.filtre;
      actualiserFiltres();
      afficherTaches();
      message.textContent = "";
    });
  });

  lienDeconnexion.addEventListener("click", () => {
    sessionStorage.removeItem("utilisateur");
  });
});
