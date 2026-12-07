// TP3 · Partie A : la page de connexion
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const formulaire = document.getElementById("formulaire");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const message = document.getElementById("message");
  const erreurPassword = document.getElementById("erreur-password");
  const bouton = document.getElementById("bouton");

  // Si une session existe déjà, l'utilisateur peut accéder directement à la liste.
  if (sessionStorage.getItem("utilisateur")) {
    window.location.href = "todo.html";
    return;
  }

  formulaire.addEventListener("submit", (event) => {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    message.textContent = "";
    erreurPassword.textContent = "";

    if (!username) {
      message.textContent = "Veuillez saisir votre nom d'utilisateur.";
      usernameInput.focus();
      return;
    }

    if (!password) {
      erreurPassword.textContent = "Veuillez saisir votre mot de passe.";
      passwordInput.focus();
      return;
    }

    bouton.disabled = true;
    bouton.textContent = "Vérification…";

    // Mot de passe demandé dans l'énoncé du TP.
    if (password === "javascript2026") {
      sessionStorage.setItem("utilisateur", username);
      window.location.href = "todo.html";
    } else {
      message.textContent = "Nom d'utilisateur ou mot de passe incorrect.";
      passwordInput.value = "";
      passwordInput.focus();
      bouton.disabled = false;
      bouton.textContent = "Se connecter";
    }
  });
});
