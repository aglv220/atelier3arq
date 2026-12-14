/*************************************************
##################################################
VARIABLES Y ELEMENTOS DOM DECLARADOS - VERSIÓN 1.0
##################################################
*************************************************/

/*****************************************
    VARIABLES GLOBALES PARA FUNCIONES
*****************************************/

var GBL_status_submenu_clicked = false;
var GBL_status_submenulist_entered = false;

var BOOL_web_loaded = false;

/*****************************************
    NOMBRES DE ELEMENTOS HTML CREADOS
*****************************************/

var CLASS_topnav_submenu = ".navigation-top-submenu";
var CLASS_topnav_submenu_list = ".navigation-top-submenu-list";
var CLASS_togicn_submenu = ".toggle-submenu";
var CLASS_togicn_parentsm = ".toggle-submenu-parent";

var CLASS_responsive_submenu = ".responsive-navigation-submenu";
var CLASS_responsive_submenu_list = ".navigation-responsive-submenu-list";
var CLASS_responsive_togicn_parentsm = ".toggle-responsive-parent-submenu";
var CLASS_responsive_togicn_submenu = ".toggle-responsive-submenu";

var CLASS_preload_spinner_container = ".spinner-container";
var CLASS_preload_spinner = ".spinner";

/*****************************************
    ELEMENTOS DOM CREADOS
*****************************************/

// PRELOAD CONTAINER ELEMENT
preload_spinner_container_element = $(CLASS_preload_spinner_container);
