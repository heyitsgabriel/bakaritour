// Slider automático da página inicial (troca de slide a cada 1 segundo).
let count = 1;

const primeiroRadio = document.getElementById('radio1');
if (primeiroRadio) {
    primeiroRadio.checked = true;

    setInterval(function () {
        nextImage();
    }, 1000);
}

function nextImage() {
    count++;
    if (count > 3) {
        count = 1;
    }

    const radio = document.getElementById('radio' + count);
    if (radio) {
        radio.checked = true;
    }
}
