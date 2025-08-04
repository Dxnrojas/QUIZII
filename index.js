 const palabras = ["casa", "carro", "hospital", "beca", "oficina"];
    let palabraOculta = "";
    let randomWord = [];
    let intentosFallidos = [];
    const tries = 6;

const random = document.getElementById("randomWord");
const letra = document.getElementById("letra");
const contador = document.getElementById("contador");
const errores = document.getElementById("errores");
const mensajeResuelto = document.getElementById("mensajeResuelto");
const randomBtn = document.getElementById("randomBtn");

input.addEventListener((event) => {
  const letrica = event.target.value;
  if (letrica.match()) {
    checkLetter(letrica);
  }
  input.value = "";
});


function gameOver() {
  if (!randomWord.includes("_")) {
    mensajeResuelto.textContent = "Ganaste :3 yei";
  } else if (intentosFallidos.length >= tries) {
    mensajeResuelto.textContent = `Perdiste :c`;
  }
}