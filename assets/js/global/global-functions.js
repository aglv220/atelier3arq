/*****************************************
##########################################
FUNCIONES GLOBALES DE LA WEB - VERSIÓN 1.0
##########################################
*****************************************/

/**** FUNCIÓN PARA INICIAR SPINNER DE CARGA DE LA WEB ****/

function init_preload_spinner(
  preload_spinner_container_element,
  load_spinner = true,
) {
  if (load_spinner) {
    preload_spinner_container_element.removeClass("display-none");

    setTimeout(() => {
      preload_spinner_container_element.addClass("hide-spinner");

      preload_spinner_container_element.removeClass("show-spinner");

      setTimeout(() => {
        BOOL_web_loaded = true;

        preload_spinner_container_element.addClass("display-none");
      }, 300);
    }, 300);
  }
}

/**** FUNCION PARA ABRIR / CERRAR SUBMENU TOPBAR ****/

function toggle_submenu_topbar(submenu_list_element) {
  let submenu_list_visible = submenu_list_element.is(":visible");
  let toggle_submenu_button = submenu_list_element.prev();
  let toggle_submenu_icon = toggle_submenu_button.children();

  if (submenu_list_visible === false) {
    // si el submenú esta oculto - se muestra
    submenu_list_element.removeClass("display-none");
    submenu_list_element.addClass("display-grid");
    submenu_list_element.addClass("grid-row-1");

    toggle_submenu_icon.removeClass("fa-chevron-down");
    toggle_submenu_icon.addClass("fa-chevron-up");

    toggle_submenu_icon.addClass("animation-rotation");
  } else if (submenu_list_visible === true) {
    // si el submenú esta visible - se oculta

    submenu_list_element.addClass("display-none");

    setTimeout(() => {
      submenu_list_element.removeClass("display-grid");
      submenu_list_element.removeClass("grid-row-1");
    }, 500);

    toggle_submenu_icon.addClass("fa-chevron-down");
    toggle_submenu_icon.removeClass("fa-chevron-up");

    toggle_submenu_icon.addClass("animation-rotation");
  }

  setTimeout(() => {
    toggle_submenu_icon.remove("animation-rotation");
  }, 500);
}

/**** FUNCION PARA MOSTRAR SUBMENU TOPBAR ****/

function show_submenu_list(submenu_list_element) {
  submenu_list_element.removeClass("display-none");
  submenu_list_element.addClass("display-grid");
  submenu_list_element.addClass("grid-row-1");
}

/**** FUNCION PARA OCULTAR SUBMENU TOPBAR ****/

function hide_submenu_list(submenu_list_element) {
  let submenu_list_visible = submenu_list_element.is(":visible");
  let toggle_submenu_button = submenu_list_element.prev();
  let toggle_submenu_icon = toggle_submenu_button.children();

  if (
    GBL_status_submenu_clicked == false &&
    submenu_list_visible == true &&
    GBL_status_submenulist_entered == false
  ) {
    submenu_list_element.addClass("display-none");

    setTimeout(() => {
      submenu_list_element.removeClass("display-grid");
      submenu_list_element.removeClass("grid-row-1");
    }, 500);

    toggle_submenu_icon.addClass("fa-chevron-down");
    toggle_submenu_icon.removeClass("fa-chevron-up");

    toggle_submenu_icon.addClass("animation-rotation");

    setTimeout(() => {
      toggle_submenu_icon.remove("animation-rotation");
    }, 500);
  }
}

/**** FUNCION PARA MOSTRAR / OCULTAR MENU RESPONSIVO ****/

function toggle_responsive_menu() {
  let lista_menu_qs = document.querySelector(".top-menu-responsive");
  let toggle_icon = document.querySelector(".toggle-menu-button");

  let status_lstmenu = document.querySelector(".top-menu-responsive.show-menu");

  if (status_lstmenu != null) {
    // SI ESTA VISIBLE - SE OCULTA

    lista_menu_qs.classList.add("hide-menu");

    setTimeout(() => {
      lista_menu_qs.classList.remove("show-menu");
    }, 500);
    toggle_icon.classList.add("menu-anim-rotation");
  } else {
    // SI ESTA OCULTO - SE MUESTRA

    lista_menu_qs.classList.remove("hide-menu");

    lista_menu_qs.classList.add("show-menu");

    toggle_icon.classList.add("menu-anim-rotation");
  }

  setTimeout(() => {
    toggle_icon.classList.remove("menu-anim-rotation");
  }, 500);
}

/**** FUNCION PARA ABRIR / CERRAR SUBMENU DE MENU RESPONSIVO ****/

function toggle_responsive_submenu(submenu_list_element) {
  let submenu_list_visible = submenu_list_element.is(":visible");
  let toggle_submenu_button = submenu_list_element.prev();
  let toggle_submenu_icon = toggle_submenu_button.children();

  if (submenu_list_visible === false) {
    // si el submenú esta oculto - se muestra

    submenu_list_element.removeClass("display-none");
    submenu_list_element.addClass("display-grid");
    submenu_list_element.addClass("grid-row-1");

    toggle_submenu_icon.removeClass("fa-chevron-down");
    toggle_submenu_icon.addClass("fa-chevron-up");

    toggle_submenu_icon.addClass("animation-rotation");
  } else if (submenu_list_visible === true) {
    // si el submenú esta visible - se oculta

    submenu_list_element.addClass("display-none");

    setTimeout(() => {
      submenu_list_element.removeClass("display-grid");
      submenu_list_element.removeClass("grid-row-1");
    }, 250);

    toggle_submenu_icon.addClass("fa-chevron-down");
    toggle_submenu_icon.removeClass("fa-chevron-up");

    toggle_submenu_icon.addClass("animation-rotation");
  }

  setTimeout(() => {
    toggle_submenu_icon.remove("animation-rotation");
  }, 250);
}
