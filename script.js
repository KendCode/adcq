/*==================================================
    ELEMENTOS Y ESTADO
==================================================*/
const botonNo = document.getElementById("no");
const botonSi = document.getElementById("si");
const modal = document.getElementById("modal");
const botonContinuar = document.getElementById("continuar");

const frases = [
  "No 😅",
  "¿Segura? 🥺",
  "Piénsalo 💕",
  "No seas malita 😢",
  "Dale una oportunidad ❤️",
  "Ya casi aceptas 😭"
];

let indice = 0;
let tamaño = 1;
let procesando = false; // evita disparos dobles (pointerenter + click en el mismo toque)
let fijado = false;     // indica si "No" ya pasó de estar en el flujo normal a position:fixed

const MARGEN = 20;        // distancia mínima a los bordes de la pantalla
const ESCALA_MINIMA = 0.45;

/*==================================================
    BOTÓN "NO" — FIJAR POSICIÓN AL PRIMER CONTACTO
==================================================*/
// Los botones arrancan centrados lado a lado (flexbox normal).
// Solo al primer contacto convertimos "No" a position:fixed,
// tomando exactamente su posición actual para que no haya salto visual.
function fijarPosicionActual() {
  if (fijado) return;

  const rect = botonNo.getBoundingClientRect();
  botonNo.style.position = "fixed";
  botonNo.style.zIndex = "1000";
  botonNo.style.transformOrigin = "top left";
  botonNo.style.left = `${rect.left}px`;
  botonNo.style.top = `${rect.top}px`;

  fijado = true;
}

/*==================================================
    BOTÓN "NO" — MOVIMIENTO
==================================================*/
function mover() {
  if (procesando) return;
  procesando = true;

  fijarPosicionActual();

  const yaTerminoLasFrases = indice >= frases.length - 1;

  // Mientras queden frases por mostrar, el botón cambia de texto,
  // se achica un poco y se reubica dentro de los límites de la pantalla.
  // Una vez mostrada la última frase, el botón deja de moverse:
  // se queda quieto y visible donde esté, nunca desaparece.
  if (!yaTerminoLasFrases) {
    indice++;
    botonNo.textContent = frases[indice];

    tamaño = Math.max(ESCALA_MINIMA, tamaño - 0.08);
    botonNo.style.transform = `scale(${tamaño})`;

    const rect = botonNo.getBoundingClientRect();

    // Límites siempre válidos, nunca negativos: el botón jamás sale de la pantalla
    const maxX = Math.max(MARGEN, window.innerWidth - rect.width - MARGEN);
    const maxY = Math.max(MARGEN, window.innerHeight - rect.height - MARGEN);

    const x = MARGEN + Math.random() * (maxX - MARGEN);
    const y = MARGEN + Math.random() * (maxY - MARGEN);

    botonNo.style.left = `${x}px`;
    botonNo.style.top = `${y}px`;
  }

  setTimeout(() => { procesando = false; }, 150);
}

// Mantiene el botón dentro de pantalla si se gira el celular o cambia el tamaño de ventana
function reajustarEnResize() {
  if (!fijado) return; // aún está en flujo normal, centrado junto a "Sí"

  const rect = botonNo.getBoundingClientRect();
  const maxX = Math.max(MARGEN, window.innerWidth - rect.width - MARGEN);
  const maxY = Math.max(MARGEN, window.innerHeight - rect.height - MARGEN);

  const xActual = parseFloat(botonNo.style.left) || MARGEN;
  const yActual = parseFloat(botonNo.style.top) || MARGEN;

  botonNo.style.left = `${Math.min(xActual, maxX)}px`;
  botonNo.style.top = `${Math.min(yActual, maxY)}px`;
}

botonNo.addEventListener("pointerenter", mover);
botonNo.addEventListener("click", mover);
botonNo.addEventListener("touchstart", (e) => {
  e.preventDefault(); // evita el "ghost click" posterior en móviles
  mover();
}, { passive: false });

window.addEventListener("resize", reajustarEnResize);

/*==================================================
    BOTÓN "SÍ" Y MODAL
==================================================*/
botonSi.addEventListener("click", () => {
  modal.classList.add("mostrar");
  modal.setAttribute("aria-hidden", "false");
});

botonContinuar.addEventListener("click", cerrarModal);

const NOMBRE = "Diana";

function cerrarModal() {
  modal.classList.remove("mostrar");
  modal.setAttribute("aria-hidden", "true");

  setTimeout(mostrarPantallaFinal, 300);
}

/*==================================================
    PANTALLA FINAL
==================================================*/
function mostrarPantallaFinal() {
  document.body.innerHTML = `
    <div class="pantalla-final">

      <div class="flores">
        <div class="tulipan t1">
          <div class="flor"></div>
          <div class="tallo"></div>
          <div class="hoja hoja1"></div>
          <div class="hoja hoja2"></div>
        </div>

        <div class="tulipan t2">
          <div class="flor"></div>
          <div class="tallo"></div>
          <div class="hoja hoja1"></div>
          <div class="hoja hoja2"></div>
        </div>

        <div class="tulipan t3">
          <div class="flor"></div>
          <div class="tallo"></div>
          <div class="hoja hoja1"></div>
          <div class="hoja hoja2"></div>
        </div>

        <div class="tulipan t4">
          <div class="flor"></div>
          <div class="tallo"></div>
          <div class="hoja hoja1"></div>
          <div class="hoja hoja2"></div>
        </div>

        <div class="tulipan t5">
          <div class="flor"></div>
          <div class="tallo"></div>
          <div class="hoja hoja1"></div>
          <div class="hoja hoja2"></div>
        </div>
      </div>

      <div class="mensaje">
        <h1>🌷 Para ti, ${NOMBRE} 🌷</h1>

        <p>
          Si estás leyendo esto, quiero que sepas que este pequeño detalle
          fue hecho pensando únicamente en ti.
        </p>

        <p>
          Desde que llegaste a mi vida has conseguido sacar sonrisas donde
          antes solo había días normales. Admiro tu forma de ser, tu manera
          de hablar, tu sonrisa y todo aquello que te hace única.
        </p>

        <p>
          No prometo una relación perfecta, porque sé que ninguna lo es,
          pero sí prometo dar siempre lo mejor de mí, respetarte, apoyarte,
          escucharte y hacer que cada día te sientas especial.
        </p>

        <p>
          Gracias por regalarme esta oportunidad.
          Espero que esta sea la primera página de una historia muy bonita
          que escribiremos juntos. ❤️
        </p>

        <h2 class="firma">Con mucho cariño... 💖</h2>
      </div>

    </div>
  `;
}