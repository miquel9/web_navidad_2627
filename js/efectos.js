document.addEventListener("DOMContentLoaded", function () {
    const arbol = document.getElementById("arbolNavidad");
    const visitasEl = document.getElementById("visitas");
    const cuentaAnoNuevoEl = document.getElementById("cuentaAnoNuevo");
    const instaladorTituloEl = document.getElementById("instaladorTitulo");
    const barraAnoNuevoEl = document.getElementById("barraAnoNuevo");
    const porcentajeAnoNuevoEl = document.getElementById("porcentajeAnoNuevo");
    const estadoAnoNuevoEl = document.getElementById("estadoAnoNuevo");
    const bsodOverlay = document.getElementById("bsodOverlay");
    const btnPoliformat = document.getElementById("btnPoliformat");
    const btnJingle = document.getElementById("btnJingleBells");
    const btnNochePaz = document.getElementById("btnNochePaz");
    const btnExcusa = document.getElementById("btnExcusa");
    const cajaExcusa = document.getElementById("cajaExcusa");
    const btnRegalo = document.getElementById("btnRegalo");
    const btnVillancicoFake = document.getElementById("btnVillancicoFake");
    const btnVirusApuntes = document.getElementById("btnVirusApuntes");

    const win95Modal = document.getElementById("win95Modal");
    const win95Titulo = document.getElementById("win95Titulo");
    const win95Icono = document.getElementById("win95Icono");
    const win95Mensaje = document.getElementById("win95Mensaje");
    const win95Aceptar = document.getElementById("win95Aceptar");
    const win95CerrarX = document.getElementById("win95CerrarX");

    let intentosRegalo = 0;
    let visitas = 404;

    function mostrarAvisoWin95(titulo, icono, mensaje) {
        if (!win95Modal) {
            return;
        }
        win95Titulo.textContent = titulo;
        win95Icono.textContent = icono;
        win95Mensaje.textContent = mensaje;
        win95Modal.hidden = false;
        win95Aceptar.focus();
    }

    function cerrarAvisoWin95() {
        if (win95Modal) {
            win95Modal.hidden = true;
        }
    }

    if (win95Modal) {
        win95Aceptar.addEventListener("click", cerrarAvisoWin95);
        win95CerrarX.addEventListener("click", cerrarAvisoWin95);
        win95Modal.addEventListener("click", function (e) {
            if (e.target === win95Modal) {
                cerrarAvisoWin95();
            }
        });
    }

    if (arbol) {
        arbol.classList.add("luces-activas");
    }

    if (cuentaAnoNuevoEl) {
        function actualizarAnoNuevo() {
            const ahora = new Date();
            const anioActual = ahora.getFullYear();
            const inicioAno = new Date(anioActual, 0, 1, 0, 0, 0);
            const proximoAno = new Date(anioActual + 1, 0, 1, 0, 0, 0);
            const diff = Math.max(0, proximoAno - ahora);
            const totalAno = proximoAno - inicioAno;
            const progreso = Math.min(100, Math.max(0, ((ahora - inicioAno) / totalAno) * 100));

            const d = Math.floor(diff / (1000 * 60 * 60 * 24));
            const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const m = Math.floor((diff / (1000 * 60)) % 60);
            const s = Math.floor((diff / 1000) % 60);

            if (instaladorTituloEl) {
                instaladorTituloEl.textContent = "Instalando Año_Nuevo_" + (anioActual + 1) + ".exe...";
            }
            if (barraAnoNuevoEl) {
                barraAnoNuevoEl.style.width = progreso.toFixed(2) + "%";
            }
            if (porcentajeAnoNuevoEl) {
                porcentajeAnoNuevoEl.textContent = progreso.toFixed(2) + "%";
            }
            if (estadoAnoNuevoEl && diff === 0) {
                estadoAnoNuevoEl.textContent = "¡Instalación completada! Reinicia tu copa para aplicar los cambios.";
            }

            cuentaAnoNuevoEl.textContent =
                String(d).padStart(2, "0") + "d " +
                String(h).padStart(2, "0") + "h " +
                String(m).padStart(2, "0") + "m " +
                String(s).padStart(2, "0") + "s";
        }
        actualizarAnoNuevo();
        setInterval(actualizarAnoNuevo, 1000);
    }

    if (btnVillancicoFake) {
        btnVillancicoFake.addEventListener("click", function () {
            window.NavidadAudio.pitido(180, 0.25, "sawtooth");
            mostrarAvisoWin95(
                "Reproductor MIDI 1995 - Error",
                "🎅",
                "JO JO JO! Error 404: Espíritu navideño no encontrado.\nVuelve a estudiar para enero. Atentamente: Jorge y Miquel.\n\n(Pista: el villancico que SÍ funciona está en los minijuegos 🕹️)"
            );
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
    }

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            if (bsodOverlay && !bsodOverlay.hidden) {
                bsodOverlay.hidden = true;
            }
            if (win95Modal && !win95Modal.hidden) {
                cerrarAvisoWin95();
            }
        }
    });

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
            mostrarAvisoWin95(
                "Descarga de Windows 95",
                "⚠️",
                "Descargando 'Apuntes_Aprobados_2026.exe'... 99%...\n\n😂 ¡Es broma! No descargues ejecutables raros, ponte a estudiar (fdo: Jorge y Miquel)."
            );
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
            mostrarAvisoWin95(
                "Regalo de Navidad Oficial",
                "🎄",
                "¡FELIZ NAVIDAD DE PARTE DE JORGE Y MIQUEL!\n\nTu regalo es: +10 puntos de karma para los exámenes de enero y un abrazo virtual."
            );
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

    const simbolosRastro = ["★", "0", "1", "❄", "*"];
    const coloresRastro = ["#ffff00", "#00ff00", "#00ffff", "#ff55ff", "#ffffff"];
    let ultimoRastro = 0;

    document.addEventListener("mousemove", function (e) {
        const ahora = Date.now();
        if (ahora - ultimoRastro < 45) {
            return;
        }
        ultimoRastro = ahora;

        const chispita = document.createElement("span");
        chispita.className = "rastro-cursor";
        chispita.textContent = simbolosRastro[Math.floor(Math.random() * simbolosRastro.length)];
        chispita.style.color = coloresRastro[Math.floor(Math.random() * coloresRastro.length)];
        chispita.style.left = e.clientX + "px";
        chispita.style.top = e.clientY + "px";
        chispita.style.fontSize = (Math.random() * 6 + 12) + "px";
        document.body.appendChild(chispita);

        setTimeout(function () {
            chispita.remove();
        }, 650);
    });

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
