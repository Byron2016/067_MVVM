// src/model.js

// Implementación del Model usando el Patrón Fábrica (la función retorna el objeto).
export function Model() {
  // Variables privadas (datos y observadores)
  const data = {};
  const listeners = [];

  // Método privado para notificar cambios
  const notify = function (attribute_name, newValue) {
    listeners.forEach(function (listener) {
      listener(attribute_name, newValue);
    });
  };

  // Métodos públicos
  const getCurrentValue = function (attribute_name) {
    return data[attribute_name];
  };

  const setCurrentValue = function (attribute_name, newValue) {
    data[attribute_name] = newValue;
    notify(attribute_name, newValue); // Activa la notificación
  };

  const subscribe = function (callback) {
    listeners.push(callback);
  };

  // Retorna la interfaz pública
  return {
    getCurrentValue,
    setCurrentValue,
    subscribe,
  };
}
