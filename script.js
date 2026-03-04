// CUENTA REGRESIVA - USANDO WHILE

// 1. Obtén el botón usando su id "generateBtn".
// 2. Obtén el contenedor donde aparecerán los números (id: "numbers").
// 3. Asigna un evento click al botón.
// 4. Crea una función llamada countdown.

// Dentro de la función:

// 6. Crea una variable llamada i y asígnale el valor 10.
// 7. Crea un ciclo while que se ejecute mientras i sea mayor o igual a 1.
// 8. Dentro del ciclo:
//      - Crea un nuevo elemento div.
//      - Asigna como texto el valor de i.
//      - Agrega la clase "number-box" al div.
//      - Agrega el div al contenedor.
//      - Disminuye i en 1.
// 9. Cierra el ciclo.

// Limpia el contenedor para eliminar números anteriores.

const button = document.getElementById("generateBtn");
const container = document.getElementById("numbers");

button.addEventListener("click", countdown);

function countdown() {
  container.innerHTML = ""; 
  let i = 10;
  while (i >= 1) {
    let div = document.createElement("div");
    div.textContent = i;
    div.classList.add("number-box");
    container.appendChild(div);
    i--;
  }
}
