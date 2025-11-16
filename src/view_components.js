// src/view_components.js

// Función para generar el HTML de la vista
export const generateAppHTML = function () {
  return `
        <h1>MVVM Example</h1>

        <h3>En esta demostración, el Nombre y Apellido se enlazan bidireccionalmente.
        Dos campos en la misma línea están enlazados al mismo atributo del modelo,
        por lo que modificar uno actualiza el otro al instante.
        </h3>

        Firstname: <input type="text" name="firstname" id="firstname"> 
                   <input type="text" name="firstname" id="firstname_label"><br>
        
        Lastname:  <input type="text" name="lastname" id="lastname"> 
                   <input type="text" name="lastname" id="lastname_label"><br>
    `;
};
