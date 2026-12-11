/******************************************
###########################################
OBSERVADOR PARA EL TOP HEADER - VERSIÓN 1.0
###########################################
******************************************/

// opciones del observador
const header_observer_options = {
  root: null,
  rootMargin: "0px",
  threshold: 0.1,
};

let ELEM_header_topbar = $(".header-top-bar");

// Función del observador que se ejecuta al llamarlo
const header_observer = new IntersectionObserver((elements, header_observer) => {
  elements.forEach((elem) => {
    if (elem.isIntersecting) {

      id_section = elem.target.attributes[1].nodeValue;

      switch (id_section) {
        case "s-transparent":
          ELEM_header_topbar.removeClass("bg-gray-solid");
          ELEM_header_topbar.addClass("bg-gray-transparent-06");
          break;
        case "s-solid":
          ELEM_header_topbar.removeClass("bg-gray-transparent-06");
          ELEM_header_topbar.addClass("bg-gray-solid");
          break;
      }
    }
  });
}, header_observer_options);

// Marcar el elemento o clase que desencadenará el observador ".observer-section"
const sections_to_observe = document.querySelectorAll(".observer-section");

// Ejecutar la funcionalidad del observador ".observer-section"
sections_to_observe.forEach((elem) => {
  header_observer.observe(elem);
});
