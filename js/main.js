const text = "No tengas miedo, Dios sigue obrando.";
const speed = 100; // velocidad de escritura

let index = 0;
const target = document.getElementById("typewriter-text");

function typeWriter() {
    if (index < text.length) {
        target.textContent += text.charAt(index);
        index++;
        setTimeout(typeWriter, speed);
    }
}

document.addEventListener("DOMContentLoaded", typeWriter);
