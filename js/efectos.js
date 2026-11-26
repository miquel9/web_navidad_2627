document.addEventListener("DOMContentLoaded", function () {
    const arbol = document.getElementById("arbolNavidad");
    const visitasEl = document.getElementById("visitas");
    const bsodOverlay = document.getElementById("bsodOverlay");
    const btnPoliformat = document.getElementById("btnPoliformat");
    const btnJingle = document.getElementById("btnJingleBells");
    const btnNochePaz = document.getElementById("btnNochePaz");
    const btnExcusa = document.getElementById("btnExcusa");
    const cajaExcusa = document.getElementById("cajaExcusa");
    const btnRegalo = document.getElementById("btnRegalo");
    const btnVillancicoFake = document.getElementById("btnVillancicoFake");
    const btnVirusApuntes = document.getElementById("btnVirusApuntes");

    let intentosRegalo = 0;
    let visitas = 404;

    if (arbol) {
        arbol.classList.add("luces-activas");
    }

    if (btnVillancicoFake) {
        btnVillancicoFake.addEventListener("click", function () {
            window.NavidadAudio.pitido(180, 0.25, "sawtooth");
            alert("🎅 JO JO JO! Error 404: Espíritu navideño no encontrado. Vuelve a estudiar para enero. Atentamente: Jorge y Miquel.\n\n(Pista: el villancico que SÍ funciona está en la sala de minijuegos 🕹️)");
        });
    }

    if (btnJingle) {
        btnJingle.addEventListener("click", function () {
            window.NavidadAudio.reproducirMelodia("jingle");
        });
    }

    if (btnNochePaz) {
        btnNochePaz.addEventListener("click", function () {
            window.NavidadAudio.reproducirMelodia("nochePaz");
        });
    }

    if (bsodOverlay && btnPoliformat) {
        function abrirBSOD() {
            window.NavidadAudio.pitido(110, 0.55, "sawtooth");
            bsodOverlay.hidden = false;
        }

        function cerrarBSOD() {
            bsodOverlay.hidden = true;
        }

        btnPoliformat.addEventListener("click", abrirBSOD);
        bsodOverlay.addEventListener("click", cerrarBSOD);
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && !bsodOverlay.hidden) {
                cerrarBSOD();
            }
        });
    }

    if (btnExcusa && cajaExcusa) {
        const excusas = [
            "Excusa #1: Un rayo cósmico invirtió un bit en mi repo y borró la rama main.",
            "Excusa #2: PoliformaT me dio error 504 justo cuando pulsé enviar a las 23:59:58.",
            "Excusa #3: Compilaba perfectamente en la máquina virtual del laboratorio 1E.",
            "Excusa #4: El WiFi de la escuela decidió tomarse vacaciones de Navidad antes que yo.",
            "Excusa #5: Hice git commit pero olvidé hacer git push antes de cenar polvorones."
        ];

        btnExcusa.addEventListener("click", function () {
            const indice = Math.floor(Math.random() * excusas.length);
            cajaExcusa.textContent = excusas[indice];
            cajaExcusa.hidden = false;
            window.NavidadAudio.pitido(540, 0.09, "triangle");
        });
    }

    if (btnVirusApuntes) {
        btnVirusApuntes.addEventListener("click", function () {
            window.NavidadAudio.pitido(220, 0.3, "sawtooth");
            alert("⚠️ ALERTA DE WINDOWS 95 ⚠️\n\nDescargando 'Apuntes_Aprobados_2026.exe'... 99%...\n\n😂 ¡Es broma! No descargues ejecutables raros, ponte a estudiar (fdo: Jorge y Miquel).");
        });
    }

    if (btnRegalo) {
        function escaparBoton() {
            intentosRegalo++;
            window.NavidadAudio.pitido(380 + intentosRegalo * 45, 0.07, "square");
            if (intentosRegalo < 8) {
                const maxDesplazamientoX = Math.min(140, Math.floor(window.innerWidth * 0.25));
                const x = Math.floor(Math.random() * maxDesplazamientoX * 2) - maxDesplazamientoX;
                const y = Math.floor(Math.random() * 140) - 70;
                btnRegalo.style.transform = "translate(" + x + "px, " + y + "px)";
            } else {
                btnRegalo.textContent = "😅 Vale, ya me dejo pulsar...";
                btnRegalo.style.transform = "translate(0px, 0px)";
            }
        }

        btnRegalo.addEventListener("mouseenter", escaparBoton);
        btnRegalo.addEventListener("click", function () {
            window.NavidadAudio.pitido(784, 0.28, "sine");
            alert("🎄 ¡FELIZ NAVIDAD DE PARTE DE JORGE Y MIQUEL! 🎄\n\nTu regalo es: +10 puntos de karma para los exámenes de enero y un abrazo virtual.");
            intentosRegalo = 0;
            btnRegalo.textContent = "🎁 ¡CONSEGUIR 10 EN TODAS LAS ASIGNATURAS! 🎁";
            btnRegalo.style.transform = "translate(0px, 0px)";
        });
    }

    if (visitasEl) {
        setInterval(function () {
            visitas++;
            visitasEl.textContent = String(visitas).padStart(6, "0");
        }, 2500);
    }

    const simbolosNieve = ["❄", "*", "0", "1", "🎄"];
    setInterval(function () {
        const copo = document.createElement("div");
        copo.className = "nieve";
        copo.textContent = simbolosNieve[Math.floor(Math.random() * simbolosNieve.length)];
        copo.style.left = Math.random() * 96 + "vw";
        copo.style.animationDuration = (Math.random() * 3 + 2.5) + "s";
        copo.style.fontSize = (Math.random() * 14 + 12) + "px";
        document.body.appendChild(copo);

        setTimeout(function () {
            copo.remove();
        }, 5500);
    }, 220);
});
