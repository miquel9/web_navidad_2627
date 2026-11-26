/* Logica arcade en canvas (asistido puntualmente con IA para escalado tactil y bucle requestAnimationFrame) */
document.addEventListener("DOMContentLoaded", function () {
    const canvas = document.getElementById("juegoCanvas");
    const ctx = canvas.getContext("2d");
    const puntosEl = document.getElementById("puntosJuego");
    const vidasEl = document.getElementById("vidasJuego");
    const recordEl = document.getElementById("recordJuego");
    const btnIniciar = document.getElementById("btnIniciarArcade");

    const CLAVE_RECORD = "jorge_miquel_navidad_record";
    const ANCHO_JUGADOR = 84;
    const ALTO_JUGADOR = 20;

    let record = Number(localStorage.getItem(CLAVE_RECORD)) || 50;
    recordEl.textContent = String(record);

    let jugadorX = (canvas.width - ANCHO_JUGADOR) / 2;
    let objetos = [];
    let puntos = 0;
    let vidas = 3;
    let juegoActivo = false;
    let animacionId = null;
    let teclas = { izquierda: false, derecha: false };

    function limitarJugador() {
        if (jugadorX < 0) {
            jugadorX = 0;
        }
        if (jugadorX > canvas.width - ANCHO_JUGADOR) {
            jugadorX = canvas.width - ANCHO_JUGADOR;
        }
    }

    function actualizarMarcador() {
        puntosEl.textContent = String(puntos);
        vidasEl.textContent = vidas > 0 ? String(vidas) : "0 (GAME OVER)";
    }

    function dibujarPortada(mensajeSuperior, mensajeInferior) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#00ff00";
        ctx.font = "bold 20px Courier New";
        ctx.textAlign = "center";
        ctx.fillText(mensajeSuperior, canvas.width / 2, canvas.height / 2 - 12);
        ctx.fillStyle = "#ffff00";
        ctx.font = "bold 15px Courier New";
        ctx.fillText(mensajeInferior, canvas.width / 2, canvas.height / 2 + 20);
        ctx.textAlign = "left";
    }

    function generarObjeto() {
        const catalogo = [
            { texto: "5.0", color: "#00ff00", valor: 10, danio: 0 },
            { texto: "*", color: "#55ff55", valor: 15, danio: 0 },
            { texto: "CAFE", color: "#ffff00", valor: 20, danio: 0 },
            { texto: "4.9", color: "#ff4444", valor: -15, danio: 1 },
            { texto: "SEGFAULT", color: "#ff00ff", valor: -25, danio: 1 }
        ];
        const elegido = catalogo[Math.floor(Math.random() * catalogo.length)];
        objetos.push({
            x: Math.random() * (canvas.width - 95) + 10,
            y: -18,
            velocidad: 2.3 + Math.random() * 2.2,
            texto: elegido.texto,
            color: elegido.color,
            valor: elegido.valor,
            danio: elegido.danio
        });
    }

    function finalizarPartida() {
        juegoActivo = false;
        cancelAnimationFrame(animacionId);
        window.NavidadAudio.pitido(130, 0.45, "sawtooth");
        dibujarPortada(
            "GAME OVER - PUNTUACION: " + puntos,
            "Pulsa 'EMPEZAR / REINICIAR PARTIDA' para intentarlo otra vez"
        );
    }

    function bucleJuego() {
        if (!juegoActivo) {
            return;
        }

        if (teclas.izquierda) {
            jugadorX -= 6;
        }
        if (teclas.derecha) {
            jugadorX += 6;
        }
        limitarJugador();

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#00ffff";
        ctx.fillRect(jugadorX, canvas.height - 30, ANCHO_JUGADOR, ALTO_JUGADOR);
        ctx.fillStyle = "#000000";
        ctx.font = "bold 13px Courier New";
        ctx.fillText("ALUMNO", jugadorX + 18, canvas.height - 16);

        if (Math.random() < 0.045) {
            generarObjeto();
        }

        for (let i = objetos.length - 1; i >= 0; i--) {
            const obj = objetos[i];
            obj.y += obj.velocidad;

            ctx.fillStyle = obj.color;
            ctx.font = "bold 18px Courier New";
            ctx.fillText(obj.texto, obj.x, obj.y);

            const colisiona =
                obj.y > canvas.height - 35 &&
                obj.y < canvas.height - 5 &&
                obj.x > jugadorX - 36 &&
                obj.x < jugadorX + ANCHO_JUGADOR;

            if (colisiona) {
                puntos = Math.max(0, puntos + obj.valor);
                if (obj.danio > 0) {
                    vidas -= obj.danio;
                    window.NavidadAudio.pitido(150, 0.22, "sawtooth");
                } else {
                    window.NavidadAudio.pitido(660, 0.1, "sine");
                }

                if (puntos > record) {
                    record = puntos;
                    recordEl.textContent = String(record);
                    localStorage.setItem(CLAVE_RECORD, String(record));
                }

                actualizarMarcador();
                objetos.splice(i, 1);

                if (vidas <= 0) {
                    finalizarPartida();
                    return;
                }
            } else if (obj.y > canvas.height + 10) {
                objetos.splice(i, 1);
            }
        }

        animacionId = requestAnimationFrame(bucleJuego);
    }

    function iniciarArcade() {
        puntos = 0;
        vidas = 3;
        objetos = [];
        jugadorX = (canvas.width - ANCHO_JUGADOR) / 2;
        juegoActivo = true;
        actualizarMarcador();
        cancelAnimationFrame(animacionId);
        window.NavidadAudio.pitido(523, 0.12, "square");
        bucleJuego();
    }

    canvas.addEventListener("mousemove", function (e) {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        jugadorX = (e.clientX - rect.left) * scaleX - ANCHO_JUGADOR / 2;
        limitarJugador();
    });

    canvas.addEventListener("touchmove", function (e) {
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        jugadorX = (e.touches[0].clientX - rect.left) * scaleX - ANCHO_JUGADOR / 2;
        limitarJugador();
    }, { passive: false });

    document.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
            teclas.izquierda = true;
        }
        if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
            teclas.derecha = true;
        }
    });

    document.addEventListener("keyup", function (e) {
        if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
            teclas.izquierda = false;
        }
        if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
            teclas.derecha = false;
        }
    });

    btnIniciar.addEventListener("click", iniciarArcade);
    dibujarPortada("PULSA 'EMPEZAR / REINICIAR PARTIDA'", "Usa raton, dedo o flechas <- ->");
});
