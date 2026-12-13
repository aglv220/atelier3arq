function only_decimals(e) {

  especiales = [8, 9, 37, 39, 46];
  numeros = "0123456789.";

  key = e.keyCode || e.which;
  tecla = String.fromCharCode(key).toLowerCase();

  tecla_especial = false
  for (var i in especiales) {
    if (key == especiales[i]) { tecla_especial = true; break; }
  }

  if (numeros.indexOf(tecla) == -1 && !tecla_especial)
    return false;
}

function only_integers(e) {
  key = e.keyCode || e.which;
  tecla = String.fromCharCode(key).toLowerCase();
  numeros = "0123456789";
  if (numeros.indexOf(tecla) == -1) { //a
    return false;
  }
}

function only_text(e) {
  especiales = [32];
  key = e.keyCode || e.which;
  tecla_especial = false;
  for (var i in especiales) {
    if (key == especiales[i]) {
      tecla_especial = true; break;
    } else if (key > 96 && key < 123) {//alt + 97 = a 
      //LETRAS MINUSCULAS
      tecla_especial = true; break;
    } else if (key > 64 && key < 91) { // alt + 65 = A 
      //LETRAS MAYUSCULAS
      tecla_especial = true; break;
    }
  }
  if (!tecla_especial)
    return false;
}

function only_alphanumeric(e) {
  key = e.keyCode || e.which;
  tecla = String.fromCharCode(key).toLowerCase();
  especiales = [32, 209, 241, 225, 233, 237, 243, 250, 193, 201, 205, 211, 218];
  caracteres = ["%"];
  numeros = "0123456789";
  tecla_especial = false;
  if (caracteres.indexOf(tecla) == -1) {
    for (var i in especiales) {
      if (key == especiales[i]) {
        tecla_especial = true; break;
      } else if (key > 96 && key < 123) {
        //LETRAS MINUSCULAS
        tecla_especial = true; break;
      } else if (key > 64 && key < 91) {
        //LETRAS MAYUSCULAS
        tecla_especial = true; break;
      }
    }
  }
  if (numeros.indexOf(tecla) == -1 && !tecla_especial)
    return false;
}

function lettersWhitesSpace(e) {
  if (e.shiftKey || e.ctrlKey || e.altKey) {
    e.preventDefault();
  } else {
    var key = e.keyCode;
    if (!((key == 8) || (key == 9) || (key == 32) || (key == 46) || (key >= 35 && key <= 40) || (key >= 65 && key <= 90) || (key == 192))) {
      e.preventDefault();
    }
  }
}

function noWhitesSpace(e) {
  //if (e.shiftKey || e.ctrlKey || e.altKey) {
  if (e.ctrlKey || e.altKey) {
    e.preventDefault();
  } else {
    var key = e.keyCode;
    if (key == 32) {
      e.preventDefault();
    }
  }
}