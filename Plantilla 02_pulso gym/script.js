
// ========================================
// PULSO — JAVASCRIPT
// ========================================


// MENÚ MÓVIL

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú" : "Abrir menú"
    );

  });


  // Cerrar menú al seleccionar una sección

  navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("open");
      menuToggle.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");

    });

  });


  // Cerrar menú con Escape

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

      navLinks.classList.remove("open");
      menuToggle.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");

    }

  });

}


// ANIMACIÓN DE ELEMENTOS AL DESPLAZARSE

const animatedElements = document.querySelectorAll(
  ".about-content, .training-card, .coach-card, .plan-card, .facility-large, .facility-small"
);

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");
        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.12
  });

  animatedElements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
  });

}
// CONTADOR ANIMADO DE ESTADÍSTICAS
const counters = document.querySelectorAll(".counter");

const animateCounter = (counter) => {
  const finalText = counter.textContent;
  const match = finalText.match(/^([^\d]*)(\d+)(.*)$/);

  if (!match) return;

  const prefix = match[1];
  const target = Number(match[2]);
  const suffix = match[3];
  const duration = 1800;
  const startTime = performance.now();

  const updateCounter = (currentTime) => {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    const currentValue = Math.floor(easedProgress * target);

    counter.textContent = prefix + currentValue + suffix;

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    } else {
      counter.textContent = finalText;
    }
  };

  requestAnimationFrame(updateCounter);
};

if ("IntersectionObserver" in window) {
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));
} else {
  counters.forEach(animateCounter);
}