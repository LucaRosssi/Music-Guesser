const songs = document.querySelectorAll('.song-hidden');

const songsArray = [];

const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault(); // evita que la página se recargue
    showSongs();
    form.reset(); // limpia el campo de entrada después de enviar
});

songs.forEach(song => {
    let texto = song.textContent.toLocaleLowerCase();
    texto = texto.trim(); // Elimina espacios en blanco al inicio y al final
    texto = texto.replace(/[^a-z0-9\s]/g, ""); // Elimina caracteres especiales
    songsArray.push(texto);
});

function showSongs() {
    let input = document.getElementById("respuesta").value.toLocaleLowerCase();
    input = input.trim(); // Elimina espacios en blanco al inicio y al final
    input = input.replace(/[^a-z0-9\s]/g, ""); // Elimina caracteres especiales
    const error = document.getElementById("emptyMessage");
    const wrong = document.getElementById("wrongMessage");
    if (input === "") {
        error.classList.remove("hidden");
        wrong.classList.add("hidden");
    return;
    } else if (!songsArray.includes(input)){
        wrong.classList.remove("hidden");
        error.classList.add("hidden");
    } else {
        for (let i = 0; i < songsArray.length; i++) {
            if (songsArray[i] === input) {
                songs[i].classList.add("song");
                songs[i].classList.remove("song-hidden");
                error.classList.add("hidden");
                wrong.classList.add("hidden");
                points += 5;
                pointsDisplay.textContent = points;
                break; // Sale del bucle una vez que encuentra la canción correcta
            }
        }
    }
}

const restartButton = document.getElementById("restartButton")

restartButton.addEventListener("click", (e) => {
    e.preventDefault(); // evita que la página se recargue

    songs.forEach(song => {
        song.classList.add("song-hidden");
        song.classList.remove("song");
    });
});

const pointsDisplay = document.getElementById("puntos");
let points = 0; 
