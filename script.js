const perroActualElement = document.getElementById("perroActual");
const API = "https://dog.ceo/api/breeds/image/random";
const spinner = document.getElementById("spinner");
spinner.classList.add("escondido");
document.getElementById("like").addEventListener("click", ()=> rankingPerros("+"));
document.getElementById("dislike").addEventListener("click", ()=> rankingPerros("-"));
const contenedorLike = document.getElementById("contenedorLike");
const contenedorDislike = document.getElementById("contenedorDislike"); 
contenedorLike.classList.add("escondido");
contenedorDislike.classList.add("escondido");

document.getElementById("saltar").addEventListener("click", nuevoPerro);

perroActualElement.addEventListener("load", ()=> {
    perroActualElement.classList.toggle("escondido", false)
    spinner.classList.toggle("escondido", true)
})

async function nuevoPerro() {
    spinner.classList.toggle("escondido", false)
    perroActualElement.classList.toggle("escondido", true)
    const respuestaServidor = await fetch(API);
    const  respuestaJson = await respuestaServidor.json();
    perroActualElement.src = respuestaJson.message;

}

function rankingPerros(ranking) {
    const nuevaImagen = document.createElement("img");
    nuevaImagen.src = perroActualElement.src;
    
    if(ranking == "+") {
        contenedorLike.appendChild(nuevaImagen);
    } else {
        contenedorDislike.appendChild(nuevaImagen)
    }

    contenedorLike.classList.toggle("escondido", false)
    contenedorDislike.classList.toggle("escondido", false)

    nuevoPerro();
}

// Ejecución
nuevoPerro();