// src/main.js
import "./style.css";

import { Model } from "./model.js";
import { ViewModel } from "./viewmodel.js";
import { generateAppHTML } from "./view_components.js"; // Importamos la función que genera el HTML

// 1. Crear el modelo e inicializar datos
const personModel = new Model();
personModel.setCurrentValue("firstname", "Nabil");
personModel.setCurrentValue("lastname", "Bouab");

// 2. Crear el ViewModel
const personViewModel = new ViewModel(personModel);

document.addEventListener("DOMContentLoaded", () => {
  // 3. Obtener el contenedor principal y inyectar el HTML
  const appContainer = document.getElementById("app");
  if (appContainer) {
    appContainer.innerHTML = generateAppHTML();
  }

  // 4. Enlazar los elementos de la vista recién inyectada

  // Firstname
  const firstnameInput = document.getElementById("firstname");
  const firstnameLabel = document.getElementById("firstname_label");
  personViewModel.bind(firstnameInput, "firstname");
  personViewModel.bind(firstnameLabel, "firstname");

  // Lastname
  const lastnameInput = document.getElementById("lastname");
  const lastnameLabel = document.getElementById("lastname_label");
  personViewModel.bind(lastnameInput, "lastname");
  personViewModel.bind(lastnameLabel, "lastname");

  console.log(
    "MVVM binding inicializado usando const/let y la vista dinámica."
  );
});
