// ==================================
// MENÚ DE NAVEGACIÓN (móvil)
// ==================================

const menuButton = document.getElementById("menuButton");
const navbarMenu = document.getElementById("navbarMenu");

if (menuButton && navbarMenu) {
    menuButton.addEventListener("click", function () {
        navbarMenu.classList.toggle("show");
        const menuAbierto = navbarMenu.classList.contains("show");
        menuButton.setAttribute("aria-expanded", menuAbierto);
    });
}

// ==================================
// CERRAR MENÚ AL SELECCIONAR OPCIÓN
// ==================================

const enlacesMenu = document.querySelectorAll(".navbar-nav .nav-link");

enlacesMenu.forEach(function (enlace) {
    enlace.addEventListener("click", function () {
        if (navbarMenu) {
            navbarMenu.classList.remove("show");
        }
        if (menuButton) {
            menuButton.setAttribute("aria-expanded", "false");
        }
    });
});

// ==================================
// AÑO AUTOMÁTICO DEL FOOTER
// ==================================

const currentYear = document.getElementById("currentYear");
if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// ==================================
// BARRA DE PROGRESO, NAVBAR COMPACTA
// Y BOTÓN "VOLVER ARRIBA"
// (optimizado: 1 actualización por frame y sin leer el layout en cada scroll)
// ==================================

const barraProgreso = document.getElementById("barraProgreso");
const barraNavegacion = document.getElementById("barraNavegacion");
const botonSubir = document.getElementById("botonSubir");

let alturaTotal = 0;
let esperandoFrame = false;

function medirAltura() {
    alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
}

function actualizarScroll() {
    esperandoFrame = false;
    const posicionActual = window.scrollY;
    const porcentajeLeido = alturaTotal > 0 ? posicionActual / alturaTotal : 0;

    if (barraProgreso) {
        // Se usa transform (más fluido que animar el ancho)
        barraProgreso.style.transform = "scaleX(" + Math.min(Math.max(porcentajeLeido, 0), 1) + ")";
    }

    if (barraNavegacion) {
        barraNavegacion.classList.toggle("navbar-scrolled", posicionActual > 40);
    }

    if (botonSubir) {
        botonSubir.classList.toggle("visible", posicionActual > 600);
    }
}

window.addEventListener("scroll", function () {
    if (!esperandoFrame) {
        esperandoFrame = true;
        requestAnimationFrame(actualizarScroll);
    }
}, { passive: true });

medirAltura();
actualizarScroll();

// La altura de la página cambia cuando cargan imágenes o videos
window.addEventListener("resize", function () {
    medirAltura();
    actualizarScroll();
});

if ("ResizeObserver" in window) {
    new ResizeObserver(function () {
        medirAltura();
        actualizarScroll();
    }).observe(document.body);
}

if (botonSubir) {
    botonSubir.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// ==================================
// APARICIÓN DE ELEMENTOS AL HACER SCROLL
// ==================================

const elementosAnimados = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const observadorAparicion = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visible");
                observadorAparicion.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.12 });

    elementosAnimados.forEach(function (elemento) {
        observadorAparicion.observe(elemento);
    });
} else {
    // Navegadores antiguos: se muestra todo sin animación
    elementosAnimados.forEach(function (elemento) {
        elemento.classList.add("visible");
    });
}

// ==================================
// RESALTAR EL ENLACE DE LA SECCIÓN ACTUAL
// ==================================

const seccionesPagina = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {
    const observadorSecciones = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
                const idSeccion = entrada.target.getAttribute("id");
                enlacesMenu.forEach(function (enlace) {
                    const apuntaAEstaSeccion = enlace.getAttribute("href") === "#" + idSeccion;
                    enlace.classList.toggle("activo", apuntaAEstaSeccion);
                });
            }
        });
    }, { rootMargin: "-45% 0px -50% 0px" });

    seccionesPagina.forEach(function (seccion) {
        observadorSecciones.observe(seccion);
    });
}

// ==================================
// LUZ QUE SIGUE AL CURSOR EN TARJETAS
// (solo con mouse, 1 actualización por frame y solo en las
// tarjetas de tecnologías; las de proyectos llevan video)
// ==================================

if (window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".tech-card").forEach(function (tarjeta) {
        let pendiente = false;
        let x = 0;
        let y = 0;

        tarjeta.addEventListener("mousemove", function (evento) {
            const limites = tarjeta.getBoundingClientRect();
            x = evento.clientX - limites.left;
            y = evento.clientY - limites.top;

            if (!pendiente) {
                pendiente = true;
                requestAnimationFrame(function () {
                    tarjeta.style.setProperty("--mx", x + "px");
                    tarjeta.style.setProperty("--my", y + "px");
                    pendiente = false;
                });
            }
        });
    });
}

// ==================================
// VIDEOS: SE REPRODUCEN SOLO CUANDO SE VEN
// (ahorra datos y batería, sobre todo en celulares)
// ==================================

const videosProyectos = document.querySelectorAll("video[data-reproducir-al-ver]");

if ("IntersectionObserver" in window) {
    const observadorVideos = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            const video = entrada.target;
            if (entrada.isIntersecting) {
                // play() devuelve una promesa; se ignora el error si el navegador bloquea la reproducción
                const promesa = video.play();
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
// MONITORES: LA PANTALLA SE ADAPTA AL VIDEO O IMAGEN
// (así nada se ve cortado)
// ==================================

const pantallasMonitor = document.querySelectorAll(".monitor-vidrio");

pantallasMonitor.forEach(function (pantalla) {
    const contenido = pantalla.querySelector("video, img");
    if (!contenido) {
        return;
    }

    // Se limita la proporción para que el monitor siempre se vea como un monitor real
    // (si se ven franjas negras arriba y abajo, sube proporcionMaxima;
    // si el monitor se ve demasiado alargado, bájala hacia 1.95)
    const proporcionMinima = 1.45;
    const proporcionMaxima = 2.3;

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

// ==================================
// GALERÍA: VISOR DE IMÁGENES AMPLIADAS
// ==================================

const visorImagen = document.getElementById("visorImagen");
const visorFoto = document.getElementById("visorFoto");
const visorTexto = document.getElementById("visorTexto");
const visorCerrar = document.getElementById("visorCerrar");

// Guarda qué imagen abrió el visor para devolver el foco al cerrarlo
let itemQueAbrioElVisor = null;

function abrirVisor(item) {
    const imagen = item.querySelector("img");
    const titulo = item.querySelector("figcaption");

    itemQueAbrioElVisor = item;

    visorFoto.src = imagen.src;
    visorFoto.alt = imagen.alt;
    // Se toma solo la primera línea del texto (el título, sin el subtítulo)
    visorTexto.textContent = titulo ? titulo.childNodes[0].textContent.trim() : imagen.alt;

    visorImagen.classList.add("abierto");
    visorImagen.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    visorCerrar.focus();
}

function cerrarVisor() {
    visorImagen.classList.remove("abierto");
    visorImagen.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    // Devuelve el foco a la imagen de la galería (útil al navegar con teclado)
    if (itemQueAbrioElVisor) {
        itemQueAbrioElVisor.focus();
        itemQueAbrioElVisor = null;
    }
}

if (visorImagen) {
    visorCerrar.addEventListener("click", cerrarVisor);

    // Clic fuera de la imagen cierra el visor
    visorImagen.addEventListener("click", function (evento) {
        if (evento.target === visorImagen) {
            cerrarVisor();
        }
    });

    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape" && visorImagen.classList.contains("abierto")) {
            cerrarVisor();
        }
    });
}

// ==================================
// GALERÍA: ABRIR IMAGEN AL HACER CLIC
// ==================================

const itemsGaleria = document.querySelectorAll(".galeria-item");

itemsGaleria.forEach(function (item) {
    item.addEventListener("click", function () {
        abrirVisor(item);
    });

    // Permite abrir con teclado (Enter o barra espaciadora)
    item.addEventListener("keydown", function (evento) {
        if (evento.key === "Enter" || evento.key === " ") {
            evento.preventDefault();
            abrirVisor(item);
        }
    });
});

console.log("Portafolio de Ángel Caldas cargado correctamente.");