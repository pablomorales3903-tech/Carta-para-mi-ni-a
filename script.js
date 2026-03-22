// LUCES TIPO ENREDADOS
let contenedor = document.querySelector(".linternas");

for(let i=0;i<40;i++){
    let luz = document.createElement("img");
    luz.src = "linterna.png";
    luz.alt = "linterna";
    luz.style.left = Math.random()*100 + "vw";
    luz.style.animationDuration = (4 + Math.random()*4) + "s";
    contenedor.appendChild(luz);
}

// MAGIA DESDE EL GIRASOL
setInterval(()=>{
    let magia = document.querySelector(".magia");
    let girasol = document.querySelector(".flor");

    let rect = girasol.getBoundingClientRect();

    magia.style.left = rect.left + rect.width/2 + "px";
    magia.style.top = rect.top + rect.height/2 + "px";

}, 600);

// INTERACCIÓN CON MOUSE
document.addEventListener("mousemove",(e)=>{
    let magia = document.querySelector(".magia");

    magia.style.left = e.clientX + "px";
    magia.style.top = e.clientY + "px";
});

// CONTROL DE MÚSICA
const botonMusica = document.getElementById("boton-musica");
const musica = document.getElementById("musica");

botonMusica.addEventListener("click", () => {
    if (musica.paused) {
        musica.play();
        botonMusica.textContent = "⏸ Pausar";
    } else {
        musica.pause();
        botonMusica.textContent = "🎵 Reproducir";
    }
});