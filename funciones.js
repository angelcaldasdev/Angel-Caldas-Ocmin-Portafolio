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
// ==================================

const barraProgreso = document.getElementById("barraProgreso");
const barraNavegacion = document.getElementById("barraNavegacion");
const botonSubir = document.getElementById("botonSubir");

function actualizarScroll() {
    const posicionActual = window.scrollY;
    const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
    const porcentajeLeido = alturaTotal > 0 ? (posicionActual / alturaTotal) * 100 : 0;

    if (barraProgreso) {
        barraProgreso.style.width = porcentajeLeido + "%";
    }

    if (barraNavegacion) {
        barraNavegacion.classList.toggle("navbar-scrolled", posicionActual > 40);
    }

    if (botonSubir) {
        botonSubir.classList.toggle("visible", posicionActual > 600);
    }
}

window.addEventListener("scroll", actualizarScroll, { passive: true });
actualizarScroll();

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
// ==================================

const tarjetasConLuz = document.querySelectorAll(".tech-card, .project-card");

tarjetasConLuz.forEach(function (tarjeta) {
    tarjeta.addEventListener("mousemove", function (evento) {
        const limites = tarjeta.getBoundingClientRect();
        tarjeta.style.setProperty("--mx", (evento.clientX - limites.left) + "px");
        tarjeta.style.setProperty("--my", (evento.clientY - limites.top) + "px");
    });
});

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
                // play() devuelve una promesa; se ignora el error si el navegador bloquea el autoplay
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
// GALERÍA: VISOR DE IMÁGENES AMPLIADAS
// ==================================

const visorImagen = document.getElementById("visorImagen");
const visorFoto = document.getElementById("visorFoto");
const visorTexto = document.getElementById("visorTexto");
const visorCerrar = document.getElementById("visorCerrar");

function abrirVisor(item) {
    const imagen = item.querySelector("img");
    const titulo = item.querySelector("figcaption");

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
// GALERÍA: CARRUSEL AUTOMÁTICO
// ==================================

const carruselGaleria = document.getElementById("carruselGaleria");

if (carruselGaleria) {
    const diapositivas = Array.from(carruselGaleria.querySelectorAll(".carrusel-slide"));
    const contenedorPuntos = document.getElementById("carruselPuntos");
    const botonAnterior = document.getElementById("carruselAnterior");
    const botonSiguiente = document.getElementById("carruselSiguiente");
    const totalDiapositivas = diapositivas.length;
    const tiempoEntreCambios = 4000; // 4 segundos

    // Si la persona prefiere menos movimiento, no se avanza sola
    const prefiereMenosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let indiceActual = 0;
    let temporizador = null;
    let pausadoPorUsuario = false;

    // Se crean los puntos indicadores
    const puntos = diapositivas.map(function (_, indice) {
        const punto = document.createElement("button");
        punto.className = "carrusel-punto";
        punto.setAttribute("aria-label", "Ir a la imagen " + (indice + 1));
        punto.addEventListener("click", function () {
            irADiapositiva(indice);
            reiniciarAutomatico();
        });
        contenedorPuntos.appendChild(punto);
        return punto;
    });

    // Calcula qué diapositiva queda al centro, a la izquierda y a la derecha
    function mostrarDiapositiva(indice) {
        indiceActual = (indice + totalDiapositivas) % totalDiapositivas;
        const indiceAnterior = (indiceActual - 1 + totalDiapositivas) % totalDiapositivas;
        const indiceSiguiente = (indiceActual + 1) % totalDiapositivas;

        diapositivas.forEach(function (diapositiva, posicion) {
            diapositiva.classList.remove("activa", "previa", "siguiente");
            if (posicion === indiceActual) {
                diapositiva.classList.add("activa");
            } else if (posicion === indiceAnterior) {
                diapositiva.classList.add("previa");
            } else if (posicion === indiceSiguiente) {
                diapositiva.classList.add("siguiente");
            }
        });

        puntos.forEach(function (punto, posicion) {
            punto.classList.toggle("activo", posicion === indiceActual);
        });
    }

    function irADiapositiva(indice) {
        mostrarDiapositiva(indice);
    }

    function iniciarAutomatico() {
        if (prefiereMenosMovimiento || temporizador) {
            return;
        }
        temporizador = setInterval(function () {
            const visorAbierto = visorImagen && visorImagen.classList.contains("abierto");
            if (!pausadoPorUsuario && !visorAbierto && !document.hidden) {
                mostrarDiapositiva(indiceActual + 1);
            }
        }, tiempoEntreCambios);
    }

    function detenerAutomatico() {
        clearInterval(temporizador);
        temporizador = null;
    }

    function reiniciarAutomatico() {
        detenerAutomatico();
        iniciarAutomatico();
    }

    botonAnterior.addEventListener("click", function () {
        mostrarDiapositiva(indiceActual - 1);
        reiniciarAutomatico();
    });

    botonSiguiente.addEventListener("click", function () {
        mostrarDiapositiva(indiceActual + 1);
        reiniciarAutomatico();
    });

    // Clic en una imagen: si es la central se amplía; si es lateral pasa al centro
    diapositivas.forEach(function (diapositiva, indice) {
        const item = diapositiva.querySelector(".galeria-item");

        function activarItem() {
            if (indice === indiceActual) {
                abrirVisor(item);
            } else {
                mostrarDiapositiva(indice);
                reiniciarAutomatico();
            }
        }

        item.addEventListener("click", activarItem);
        item.addEventListener("keydown", function (evento) {
            if (evento.key === "Enter" || evento.key === " ") {
                evento.preventDefault();
                activarItem();
            }
        });
    });

    // Se pausa mientras el cursor o el teclado están sobre el carrusel
    carruselGaleria.addEventListener("mouseenter", function () { pausadoPorUsuario = true; });
    carruselGaleria.addEventListener("mouseleave", function () { pausadoPorUsuario = false; });
    carruselGaleria.addEventListener("focusin", function () { pausadoPorUsuario = true; });
    carruselGaleria.addEventListener("focusout", function () { pausadoPorUsuario = false; });

    // Deslizar con el dedo en celulares
    let inicioToqueX = 0;

    carruselGaleria.addEventListener("touchstart", function (evento) {
        inicioToqueX = evento.changedTouches[0].clientX;
    }, { passive: true });

    carruselGaleria.addEventListener("touchend", function (evento) {
        const diferencia = evento.changedTouches[0].clientX - inicioToqueX;
        if (Math.abs(diferencia) > 40) {
            mostrarDiapositiva(diferencia < 0 ? indiceActual + 1 : indiceActual - 1);
            reiniciarAutomatico();
        }
    }, { passive: true });

    mostrarDiapositiva(0);
    iniciarAutomatico();
}

console.log("Portafolio de Ángel Caldas cargado correctamente.");
