document.addEventListener("DOMContentLoaded", () => {
    // ===========================================
    // 1. LÓGICA DE MODO OSCURO / CLARO
    // ===========================================
    const themeToggle = document.getElementById('theme-toggle');
    const themeStyle = document.getElementById('theme-style');
    const darkModeStylePath = "{% static 'css/theme-dark.css' %}";
    const lightModeStylePath = "{% static 'css/theme-light.css' %}";

    // Función para aplicar el tema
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
    
    // Si no hay tema guardado, usa la preferencia del sistema; si no, usa oscuro por defecto
    if (savedTheme) {
        applyTheme(savedTheme === 'dark');
    } else {
        applyTheme(prefersDark);
    }

    // Listener para el botón
    themeToggle.addEventListener('click', () => {
        const currentTheme = localStorage.getItem('theme');
        const newThemeIsDark = currentTheme === 'light';
        applyTheme(newThemeIsDark);
    });


    // ===========================================
    // 2. LÓGICA DE CARRUSEL INFINITO DE NOTICIAS
    // (TU CÓDIGO ANTERIOR MÁS ROBUSTO)
    // ===========================================
    const carrusel = document.querySelector(".grid-noticias");
    if (!carrusel) return;

    // Duplicar contenido para efecto infinito
    carrusel.innerHTML += carrusel.innerHTML;

    // Estilo necesario (Aseguramos que no interfiera con CSS)
    carrusel.style.display = "flex";
    carrusel.style.whiteSpace = "nowrap";
    carrusel.style.overflowX = "hidden"; // Asegura que solo se vea un carrusel
    carrusel.parentElement.style.overflow = "hidden"; // Importante para el contenedor

    let scrollAmount = 0;
    const velocidad = 0.5; // Velocidad ajustada para suavidad

    function autoScroll() {
        // Lógica de scroll
        carrusel.scrollLeft += velocidad;

        // Reinicia cuando llega a la mitad del contenido duplicado
        if (carrusel.scrollLeft >= carrusel.scrollWidth / 2) {
            carrusel.scrollLeft = 0;
        }

        requestAnimationFrame(autoScroll);
    }

    autoScroll();
});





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