// Datos de las respuestas aleatorias
const randomResponses = [
  {
    description: "por favor dime que si ari",
    img:
      "https://i.pinimg.com/originals/db/aa/c1/dbaac13f6278b91a15e480752b8a7242.gif"
  },
  {
    description: "Piénsalo de nuevo y toma buena eleccion.",
    img:
      "https://i.pinimg.com/originals/77/6b/21/776b215bed3deeef47fd3aa657685a18.gif"
  },
  {
    description: "Eserio amor dime que sí.",
    img:
      "https://www.gifmaniacos.es/wp-content/uploads/2019/05/gatitos-kawaii-gifmaniacos.es-19.gif"
  },
  {
    description: "No tengas miedo, será muy rico amor mio.",
    img:
      "https://i.pinimg.com/originals/e1/c3/88/e1c388133e0f998e25bb17c837b74a14.gif"
  },
  {
    description: "Confía en mí mi nerra.",
    img: "https://media.tenor.com/Bn88VELdNI8AAAAi/peach-goma.gif"
  },
  {
    description: "No hay nadie mejor que yo dime que si.",
    img:
      "https://i.pinimg.com/originals/c6/b3/0d/c6b30d1a2dc178aeb92de63295d4ae64.gif"
  },
  {
    description: "Te prometo que la pasaremos muy bien.",
    img: "https://media.tenor.com/N2oqtqaB_G0AAAAi/peach-goma.gif"
  },
  {
    description: "No dejes que el miedo te detenga tu y yo en barinas.",
    img:
      "https://i.pinimg.com/originals/db/aa/c1/dbaac13f6278b91a15e480752b8a7242.gif"
  },
  {
    description: "Confía en el destino, nos está dando una señal.",
    img: "https://media.tenor.com/cbEccaK9QxMAAAAi/peach-goma.gif"
  },
  {
    description: "Confía en mí solo dejate llevar y di que si.",
    img:
      "https://i.pinimg.com/originals/db/aa/c1/dbaac13f6278b91a15e480752b8a7242.gif"
  },
  {
    description: "No te arrepentirás.",
    img: "https://media.tenor.com/I7KdFaMzUq4AAAAi/peach-goma.gif"
  }
];

// Variables de estado
let valueSi = false;
let agrandar = 60;
let imagenCargada = false;

// Función para elegir una respuesta aleatoria
function randomResponse() {
  let index = Math.floor(Math.random() * randomResponses.length);
  let response = randomResponses[index];
  document.getElementById("randomImage").src = response.img;
  document.getElementById("noBtn").innerText = response.description;
  if (agrandar <= 700) {
    agrandar += 100;
    document.getElementById("yesBtn").style.height = agrandar + "px";
  }
}
// Configuración de los eventos de los botones
document.getElementById("yesBtn").addEventListener("click", () => {
  valueSi = true;
  document.getElementById("title").innerText = "Sabía que dirías que sí ❤️!";
  document.getElementById("randomImage").src =
    "https://i.pinimg.com/originals/9b/dc/c6/9bdcc6206c1d36a37149d31108c6bb41.gif";
});

document.getElementById("noBtn").addEventListener("click", () => {
  randomResponse();
});
