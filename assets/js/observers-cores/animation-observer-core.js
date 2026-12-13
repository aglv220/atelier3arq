/*****************************************************************
##################################################################
OBSERVADOR PARA ANIMACIONES DE APARICIÓN DE ELEMNTOS - VERSIÓN 1.0
##################################################################
******************************************************************/

// opciones del observador
const animations_observer_options = {
  root: null,
  rootMargin: "0px",
  threshold: 0.1,
};

// Función del observador que se ejecuta al llamarlo
const observer_animations = new IntersectionObserver(
  (elements, observer_animations) => {
    elements.forEach((elem) => {
      if (elem.isIntersecting) {
        // añadir clase 'is-visible' cuando sea visible
        elem.target.classList.add("is-visible");

        // dejar de ejecutar el observador
        observer_animations.unobserve(elem.target);
      }
    });
  },
  animations_observer_options,
);

// Marcar el elemento o clase que desencadenará el observador "fade-in-up"
const animated_elements = document.querySelectorAll(".fade-in-up");

// Ejecutar la funcionalidad del observador "fade-in-up"
animated_elements.forEach((elem) => {
  observer_animations.observe(elem);
});
