const guideContainer = document.getElementById("contenedor");

class guide {
    constructor(img, titulo, link) {
        this.img = img;
        this.titulo = titulo;
        this.link = link;
    }
};

const guides = [
    new guide("../assets/acdc.png", "AC/DC", "../html/acdc.html"),
    new guide("../assets/beatlles.png", "The Beatles", "../html/beatles.html"),
    new guide("../assets/guns-n-roses.png", "Guns N' Roses", "../html/guns-n-roses.html"),
    new guide("../assets/metalica.png", "Metallica", "../html/metallica.html"),
    new guide("../assets/queen.png", "Queen", "../html/queen.html"),
    new guide("../assets/rolling-stones.png", "The Rolling Stones", "../html/rolling-stones.html")
];


function crearCardGuia(portada,title,link){
    return `
        <a href="${link}" rel="noopener noreferrer" class="href-normalizado">
            <img src="${portada}" alt="${title}" class="banda-portada">
             <p>${title}</p>
        </a> 
    `;
}

const fragmento = document.createDocumentFragment();

function agregarGuia(){
    for (let i = 0; i < 6; i++) {
        let div = document.createElement("div");
        div.classList.add("band-card","escala");
        div.tabIndex = i + 1;

        let guia = crearCardGuia(guides[i].img,guides[i].titulo,guides[i].link);
        div.innerHTML = guia;
        fragmento.appendChild(div);
    };
    guideContainer.appendChild(fragmento);
}

agregarGuia();

//Agregar funcionalidad al botón de "Ver más"

let btnExpandir = document.getElementById("expandir");

let currentIndex = 12;   // comienza desde la guía Nº13
const batchSize = 4; // número de guías a agregar por clic

function agregarGuiaDesdeIndex(inicio, cantidad) {
    const fragmento = document.createDocumentFragment();

    const fin = Math.min(inicio + cantidad, guides.length);

    for (let i = inicio; i < fin; i++) {
        let div = document.createElement("div");
        div.classList.add("guide-card-popular","escala");
        div.dataset.consola = guides[i].dataConsola;
        div.dataset.fecha = guides[i].dataFecha || "";
        div.tabIndex = i + 1;

        let guia = crearCardGuia(guides[i].img, guides[i].titulo, guides[i].link);
        div.innerHTML = guia;

        fragmento.appendChild(div);
    }

    guideContainer.appendChild(fragmento);
}

btnExpandir.addEventListener("click", () => {

    agregarGuiaDesdeIndex(currentIndex, batchSize);

    currentIndex += batchSize;  

    // Si ya no quedan más guías, desactivar u ocultar el botón
    if (currentIndex >= guides.length) {
        btnExpandir.disabled = true; 
        btnExpandir.textContent = "No hay más guías";
    }
});

function crearGuiaPopular(guia, index = 0) {
    let div = document.createElement("div");
    div.classList.add("guide-card-popular", "escala");
    div.dataset.consola = guia.dataConsola;
    div.dataset.fecha = guia.dataFecha || "";
    div.tabIndex = index + 1;

    div.innerHTML = crearCardGuia(guia.img, guia.titulo, guia.link);
    return div;
}

