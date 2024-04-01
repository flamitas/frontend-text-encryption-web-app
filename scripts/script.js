// Función para encriptar el texto
function encriptar(texto) {let resultado = "";
for (let i = 0; i < texto.length; i++) {
  let letra = texto.charAt(i);
  let codigo = letra.charCodeAt(0);
  if (codigo >= 65 && codigo <= 90) {
    // Letras mayúsculas
    resultado += String.fromCharCode((codigo - 65 + 3) % 26 + 65);
  } else if (codigo >= 97 && codigo <= 122) {
    // Letras minúsculas
    resultado += String.fromCharCode((codigo - 97 + 3) % 26 + 97);
  } else {
    resultado += letra;
  }
}
return resultado;
}

// Función para desencriptar el texto
function desencriptar(texto) {
  let resultado = "";
  for (let i = 0; i < texto.length; i++) {
    let letra = texto.charAt(i);
    let codigo = letra.charCodeAt(0);
    if (codigo >= 65 && codigo <= 90) {
      // Letras mayúsculas
      resultado += String.fromCharCode((codigo - 65 - 3 + 26) % 26 + 65);
    } else if (codigo >= 97 && codigo <= 122) {
      // Letras minúsculas
      resultado += String.fromCharCode((codigo - 97 - 3 + 26) % 26 + 97);
    } else {
      resultado += letra;
    }
  }
  return resultado;
}

// Variables para capturar los elementos del HTML
let inputTexto = document.getElementById("input-texto");
let outputTexto = document.getElementById("output-texto");
let btnEncriptar = document.getElementById("btn-encriptar");
let btnDesencriptar = document.getElementById("btn-desencriptar");

// Evento para el botón de encriptar
btnEncriptar.addEventListener("click", function () {
  // Llamada a la función de encriptar con el valor del input
  let textoEncriptado = encriptar(inputTexto.value);
  // Asignación del texto encriptado al output
  outputTexto.value = textoEncriptado;
});

// Evento para el botón de desencriptar
btnDesencriptar.addEventListener("click", function () {
  // Llamada a la función de desencriptar con el valor del input
  let textoDesencriptado = desencriptar(inputTexto.value);
  // Asignación del texto desencriptado al output
  outputTexto.value = textoDesencriptado;
});