// src/view_components.js

export function generateAppHTML() {
  return `
    <h1>MVVM Example</h1>

    <h3>On one line, we have the firstname and on the other you can enter the lastname.</h3>
    <h3>Two entries on the same line are bound to the same model.</h3>
    <h3>As a consequence,</h3>
    <h3>
      if you modify one box on one line, the other entry on the same line will update itself because the model will notify that it has changed to all the listeners.</h3>

    Firstname: <input type="text" name="firstname" id="firstname"> 
               <input type="text" name="firstname" id="firstname_label"><br>
        
    Lastname:  <input type="text" name="lastname" id="lastname"> 
               <input type="text" name="lastname" id="lastname_label"><br>
  `;
}
