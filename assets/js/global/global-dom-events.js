/***************************************************
####################################################
EVENTOS DE ELEMENTOS DOM HTML GLOBALES - VERSIÓN 1.0
####################################################
****************************************************/

$(document).ready(function () {
  /**** EJECUTAR LLAMADO DE FUNCIONES REQUERIDAS DURANTE LA CARGA DE LA WEB ****/

  load_startup_functions();

  /**** FUNCIÓN QUE LLAMA TODAS LAS FUNCIONES REQUERIDAS DURANTE LA CARGA DE LA WEB ****/

  function load_startup_functions() {
    // INICIAR PRELOAD [SPINNER DE CARGA] DE LA WEB
    init_preload_spinner(preload_spinner_container_element, false);
  }

  // EVENTO: CUANDO SALE EL MOUSE - TOP NAVIGATION SUBMENU

  $(CLASS_topnav_submenu).mouseleave(function () {
    var navtop_submenu = $(this);
    var submenu_list = navtop_submenu.children().last();

    setTimeout(() => {
      hide_submenu_list(submenu_list);
    }, 1000);
  });

  // EVENTO: CUANDO ENTRA EL MOUSE - TOP NAVIGATION SUBMENU LIST

  $(CLASS_topnav_submenu_list).mouseenter(function () {
    var submenu_list = $(this);
    show_submenu_list(submenu_list);

    GBL_status_submenulist_entered = true;
  });

  // EVENTO: CUANDO SALE EL MOUSE - TOP NAVIGATION SUBMENU LIST

  $(CLASS_topnav_submenu_list).mouseleave(function () {
    var submenu_list = $(this);

    GBL_status_submenulist_entered = false;

    hide_submenu_list(submenu_list);

    GBL_status_submenu_clicked = false;
  });

  // EVENTO: CLICK A BOTON - TOOGLE ICON PARA ABRIR SUBMENU TOP BAR NAV

  $(CLASS_togicn_submenu).on("click", function () {
    var tooglesm_elem = $(this);
    var submenu_list = tooglesm_elem.next();

    GBL_status_submenu_clicked = true;

    toggle_submenu_topbar(submenu_list);

    setTimeout(() => {
      GBL_status_submenu_clicked = false;
    }, 500);
  });

  // EVENTO: CLICK A BOTON - PARENT TOGGLE PARA ABRIR SUBMENU TOP BAR NAV

  /*$(CLASS_togicn_parentsm).on("click", function () {
    var tooglesm_parent = $(this);
    var tooglesm_elem = tooglesm_parent.next();
    var submenu_list = tooglesm_elem.next();

    GBL_status_submenu_clicked = true;

    toggle_submenu_topbar(submenu_list);

    setTimeout(() => {
      GBL_status_submenu_clicked = false;
    }, 500);
  });*/

  // EVENTO: CLICK A BOTON - TOOGLE ICON PARA ABRIR SUBMENU DE MENU RESPONSIVO

  $(CLASS_responsive_togicn_submenu).on("click", function () {
    var tooglesm_elem = $(this);
    var submenu_list = tooglesm_elem.next();

    toggle_responsive_submenu(submenu_list);
  });

  // EVENTO: CLICK A BOTON - PARENT TOOGLE ITEM PARA ABRIR SUBMENU DE MENU RESPONSIVO

  /*$(CLASS_responsive_togicn_parentsm).on("click", function () {
    var parent_tooglesm_elem = $(this);
    var tooglesm_elem = parent_tooglesm_elem.next();
    var submenu_list = tooglesm_elem.next();

    toggle_responsive_submenu(submenu_list);
  });*/
});
