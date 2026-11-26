document.addEventListener("DOMContentLoaded", function () {
    const slot1 = document.getElementById("slot1");
    const slot2 = document.getElementById("slot2");
    const slot3 = document.getElementById("slot3");
    const textoSlots = document.getElementById("textoSlots");
    const btnTirar = document.getElementById("btnTirarSlots");

    const simbolosSlot = ["5.0", "4.9", "☕", "10", "NP", "🎄"];
    let girando = false;

    function elegirAleatorio() {
        return simbolosSlot[Math.floor(Math.random() * simbolosSlot.length)];
    }

    btnTirar.addEventListener("click", function () {
        if (girando) {
            return;
        }
        girando = true;
        btnTirar.disabled = true;
        let vueltas = 0;

        const intervalo = setInterval(function () {
            slot1.textContent = elegirAleatorio();
            slot2.textContent = elegirAleatorio();
            slot3.textContent = elegirAleatorio();
            window.NavidadAudio.pitido(300 + vueltas * 30, 0.05, "square");
            vueltas++;

            if (vueltas > 12) {
                clearInterval(intervalo);
                girando = false;
                btnTirar.disabled = false;

                const s1 = slot1.textContent;
                const s2 = slot2.textContent;
                const s3 = slot3.textContent;

                if (s1 === s2 && s2 === s3) {
                    textoSlots.textContent = "🎉 ¡JACKPOT (" + s1 + " " + s2 + " " + s3 + ")! ¡MATRÍCULA DE HONOR Y TURRÓN GRATIS!";
                    window.NavidadAudio.pitido(880, 0.35, "sine");
                } else if (s1 === "4.9" || s2 === "4.9" || s3 === "4.9") {
                    textoSlots.textContent = "😭 Te ha salido un 4.9... Toca ir a revisión con cara de pena.";
                    window.NavidadAudio.pitido(160, 0.28, "sawtooth");
                } else if (s1 === "NP" && s2 === "NP") {
                    textoSlots.textContent = "☕ Doble NP: necesitas dos cafés de la máquina del 1E antes de enero.";
                    window.NavidadAudio.pitido(240, 0.2, "triangle");
                } else {
                    textoSlots.textContent = "📚 Combinación mixta: aprobarás si empiezas a estudiar hoy mismo.";
                    window.NavidadAudio.pitido(523, 0.14, "sine");
                }
            }
        }, 70);
    });
});
