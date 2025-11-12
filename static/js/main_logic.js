document.addEventListener("DOMContentLoaded", () => {
    // ===========================================
    // 1. LÓGICA DE MODO OSCURO / CLARO
    // ===========================================
    const themeToggle = document.getElementById('theme-toggle');
    const themeStyle = document.getElementById('theme-style');

    // 🔑 Rutas sin la etiqueta de Django, asumiendo que el archivo JS está en static/js/
    // Y los CSS están en static/css/
    const darkModeStylePath = "/static/css/theme-dark.css"; 
    const lightModeStylePath = "/static/css/theme-light.css";

    // ... (El resto de la función applyTheme, etc., permanece igual) ...
    function applyTheme(isDark) {
        if (isDark) {
            themeStyle.href = darkModeStylePath;
            themeToggle.innerHTML = "🌙"; // Icono de Luna
            document.body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
        } else {
            themeStyle.href = lightModeStylePath;
            themeToggle.innerHTML = "☀️"; // Icono de Sol
            document.body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
        }
    }

    // Cargar preferencia al inicio
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        applyTheme(savedTheme === 'dark');
    } else {
        // Usar oscuro por defecto si no hay preferencia y el sistema no especifica
        applyTheme(prefersDark); 
    }

    // Listener para el botón
    if (themeToggle) { // Verificar si el botón existe
        themeToggle.addEventListener('click', () => {
            const currentTheme = localStorage.getItem('theme');
            const newThemeIsDark = currentTheme === 'light' || currentTheme === null; // Si es nulo, ir a oscuro
            applyTheme(newThemeIsDark);
        });
    }


    // ===========================================
    // 2. LÓGICA DE CARRUSEL INFINITO DE NOTICIAS
    // ===========================================
    const carrusel = document.querySelector(".grid-noticias");
    if (!carrusel) return;

    // Duplicar contenido para efecto infinito
    carrusel.innerHTML += carrusel.innerHTML;

    // Estilo necesario (Aseguramos que no interfiera con CSS)
    carrusel.style.display = "flex";
    carrusel.style.whiteSpace = "nowrap";
    carrusel.style.overflowX = "hidden";
    carrusel.parentElement.style.overflow = "hidden"; 

    let scrollAmount = 0;
    const velocidad = 0.5;

    function autoScroll() {
        carrusel.scrollLeft += velocidad;

        if (carrusel.scrollLeft >= carrusel.scrollWidth / 2) {
            carrusel.scrollLeft = 0;
        }

        requestAnimationFrame(autoScroll);
    }

    autoScroll();
});

//carrusel con pausa al hover

document.addEventListener("DOMContentLoaded", () => {
  const carrusel = document.getElementById("carrusel-track");
  if (!carrusel) return;

  // Duplicar contenido si hay suficientes noticias
  if (carrusel.children.length >= 4) {
    carrusel.innerHTML += carrusel.innerHTML;
  }

  let pausado = false;
  const velocidad = 0.6;

  function autoScroll() {
    if (!pausado) {
      carrusel.scrollLeft += velocidad;
      if (carrusel.scrollLeft >= carrusel.scrollWidth / 2) {
        carrusel.scrollLeft = 0;
      }
    }
    requestAnimationFrame(autoScroll);
  }

  carrusel.addEventListener("mouseenter", () => pausado = true);
  carrusel.addEventListener("mouseleave", () => pausado = false);

  autoScroll();
});