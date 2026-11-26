/* Sintetizador basico con Web Audio API (asistido puntualmente con IA para frecuencias y envolvente) */
(function () {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    let contexto = null;
    let audioActivo = true;
    let temporizadoresMelodia = [];

    function obtenerContexto() {
        if (!AudioContextClass) {
            return null;
        }
        if (!contexto) {
            contexto = new AudioContextClass();
        }
        if (contexto.state === "suspended") {
            contexto.resume();
        }
        return contexto;
    }

    function pitido(frecuencia, duracion, tipo) {
        if (!audioActivo) {
            return;
        }
        const ctx = obtenerContexto();
        if (!ctx) {
            return;
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = tipo || "square";
        osc.frequency.setValueAtTime(frecuencia, ctx.currentTime);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duracion);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duracion);
    }

    function detenerMelodia() {
        temporizadoresMelodia.forEach((id) => clearTimeout(id));
        temporizadoresMelodia = [];
    }

    function reproducirMelodia(nombre) {
        detenerMelodia();
        const partituras = {
            jingle: [
                [330, 0.18], [330, 0.18], [330, 0.36],
                [330, 0.18], [330, 0.18], [330, 0.36],
                [330, 0.18], [392, 0.18], [262, 0.28], [294, 0.14], [330, 0.55]
            ],
            nochePaz: [
                [392, 0.35], [440, 0.16], [392, 0.25], [330, 0.5],
                [392, 0.35], [440, 0.16], [392, 0.25], [330, 0.5],
                [587, 0.35], [587, 0.22], [494, 0.5],
                [523, 0.35], [523, 0.22], [392, 0.55]
            ]
        };

        const notas = partituras[nombre];
        if (!notas) {
            return;
        }

        let acumuladoMs = 0;
        notas.forEach(([freq, dur]) => {
            const id = setTimeout(() => {
                pitido(freq, dur, "square");
            }, acumuladoMs);
            temporizadoresMelodia.push(id);
            acumuladoMs += (dur + 0.05) * 1000;
        });
    }

    function alternarAudio() {
        audioActivo = !audioActivo;
        if (!audioActivo) {
            detenerMelodia();
        } else {
            pitido(523, 0.08, "sine");
        }
        return audioActivo;
    }

    window.NavidadAudio = {
        pitido: pitido,
        reproducirMelodia: reproducirMelodia,
        alternarAudio: alternarAudio,
        estaActivo: function () {
            return audioActivo;
        }
    };
})();
