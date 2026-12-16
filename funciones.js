// ==================================
// AÑO AUTOMÁTICO DEL PIE DE PÁGINA
// ==================================
document.getElementById("anioActual").textContent = new Date().getFullYear();

// ==================================
// BARRA DE NAVEGACIÓN: SOMBRA AL BAJAR Y BOTÓN "VOLVER ARRIBA"
// (un solo listener pasivo, sin leer el layout)
// ==================================
const barraNavegacion = document.getElementById("navegacion");
const botonSubir = document.getElementById("botonSubir");

window.addEventListener("scroll", function () {
    barraNavegacion.classList.toggle("con-sombra", window.scrollY > 10);
    botonSubir.classList.toggle("visible", window.scrollY > 600);
}, { passive: true });

botonSubir.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ==================================
// VIDEOS: SE CARGAN Y REPRODUCEN SOLO CUANDO SE VEN
// (ahorra datos y batería; con preload="none" no descargan nada antes)
// ==================================
const videosProyectos = document.querySelectorAll("video[data-reproducir-al-ver]");

if ("IntersectionObserver" in window) {
    const observadorVideos = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            const video = entrada.target;
            if (entrada.isIntersecting) {
                const promesa = video.play();
                // Si el navegador bloquea la reproducción, se ignora el error
                if (promesa !== undefined) {
                    promesa.catch(function () {});
                }
            } else {
                video.pause();
            }
        });
    }, { threshold: 0.35 });

    videosProyectos.forEach(function (video) {
        observadorVideos.observe(video);
    });
}

// ==================================
// GALERÍA: VISOR DE IMAGEN AMPLIADA
// ==================================
const visor = document.getElementById("visor");
const fotoVisor = visor.querySelector("img");

document.querySelectorAll(".galeria button").forEach(function (boton) {
    boton.addEventListener("click", function () {
        const imagen = boton.querySelector("img");
        fotoVisor.src = imagen.src;
        fotoVisor.alt = imagen.alt;
        visor.showModal();
    });
});

// Un clic en cualquier parte del visor lo cierra
visor.addEventListener("click", function () {
    visor.close();
});

// ==================================
// MONITORES: LA PANTALLA SE ADAPTA AL VIDEO O IMAGEN
// (así nada se ve cortado; la proporción se limita para que siga viéndose como monitor)
// ==================================
const proporcionMinima = 1.45;
const proporcionMaxima = 2.3;

document.querySelectorAll(".monitor-vidrio").forEach(function (pantalla) {
    const contenido = pantalla.querySelector("video, img");
    if (!contenido) {
        return;
    }

    function ajustarProporcion(ancho, alto) {
        if (!ancho || !alto) {
            return;
        }
        const proporcion = Math.min(Math.max(ancho / alto, proporcionMinima), proporcionMaxima);
        pantalla.style.aspectRatio = proporcion;
    }

    if (contenido.tagName === "VIDEO") {
        if (contenido.readyState >= 1) {
            ajustarProporcion(contenido.videoWidth, contenido.videoHeight);
        }
        contenido.addEventListener("loadedmetadata", function () {
            ajustarProporcion(contenido.videoWidth, contenido.videoHeight);
        });
    } else {
        if (contenido.complete && contenido.naturalWidth) {
            ajustarProporcion(contenido.naturalWidth, contenido.naturalHeight);
        }
        contenido.addEventListener("load", function () {
            ajustarProporcion(contenido.naturalWidth, contenido.naturalHeight);
        });
    }
});