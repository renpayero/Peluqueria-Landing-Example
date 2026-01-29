// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ===== MOBILE MENU TOGGLE =====
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Cerrar menú al hacer click en un link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  });
});

// ===== ANIMATED COUNTERS =====
const observerOptions = {
  threshold: 0.5,
  rootMargin: "0px",
};

const animateCounter = (element, target, duration = 2000) => {
  let start = 0;
  const increment = target / (duration / 16);

  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(start);
    }
  }, 16);
};

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && !entry.target.classList.contains("counted")) {
      entry.target.classList.add("counted");
      const target = parseInt(entry.target.dataset.target);
      animateCounter(entry.target, target);
    }
  });
}, observerOptions);

document.querySelectorAll(".stat-number").forEach((stat) => {
  statsObserver.observe(stat);
});

// ===== SCROLL REVEAL ANIMATIONS =====
const revealOnScroll = () => {
  const reveals = document.querySelectorAll(
    ".service-card, .pricing-card, .testimonial-card, .gallery-item, .contact-card",
  );

  reveals.forEach((element, index) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < window.innerHeight - elementVisible) {
      setTimeout(() => {
        element.style.opacity = "1";
        element.style.transform = "translateY(0)";
      }, index * 100);
    }
  });
};

// Inicializar elementos para animación
document
  .querySelectorAll(
    ".service-card, .pricing-card, .testimonial-card, .gallery-item, .contact-card",
  )
  .forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "all 0.6s ease";
  });

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// ===== PARALLAX EFFECT =====
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const parallaxElements = document.querySelectorAll(".hero-bg");

  parallaxElements.forEach((element) => {
    const speed = 0.5;
    element.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

// ===== TYPING EFFECT FOR HERO =====
const heroSubtitle = document.querySelector(".hero-subtitle");
if (heroSubtitle) {
  const originalText = heroSubtitle.textContent;
  heroSubtitle.textContent = "";

  let charIndex = 0;
  const typingSpeed = 50;

  setTimeout(() => {
    const typeWriter = () => {
      if (charIndex < originalText.length) {
        heroSubtitle.textContent += originalText.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, typingSpeed);
      }
    };
    typeWriter();
  }, 1200);
}

// ===== TESTIMONIALS SLIDER (Auto-rotate) =====
const testimonials = document.querySelectorAll(".testimonial-card");
let currentTestimonial = 0;

const rotateTestimonials = () => {
  testimonials.forEach((card, index) => {
    card.style.order = index === currentTestimonial ? "-1" : "0";

    if (index === currentTestimonial) {
      card.style.transform = "scale(1.05)";
      card.style.boxShadow = "0 10px 40px rgba(212, 175, 55, 0.4)";
    } else {
      card.style.transform = "scale(1)";
      card.style.boxShadow = "none";
    }
  });

  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
};

// Rotar cada 5 segundos
setInterval(rotateTestimonials, 5000);

// ===== GALLERY LIGHTBOX EFFECT =====
const galleryItems = document.querySelectorAll(".gallery-item");

galleryItems.forEach((item) => {
  item.addEventListener("click", function () {
    // Agregar efecto de flash
    this.style.animation = "flash 0.3s ease";
    setTimeout(() => {
      this.style.animation = "";
    }, 300);
  });
});

// Agregar la animación flash al CSS
const style = document.createElement("style");
style.textContent = `
    @keyframes flash {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.7; }
    }
`;
document.head.appendChild(style);

// ===== PRICING CARD GLOW EFFECT =====
document.querySelectorAll(".pricing-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  });
});

// ===== SERVICE CARD TILT EFFECT =====
document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform =
      "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";
  });
});

// ===== WHATSAPP BUTTON ANIMATION =====
const whatsappFloat = document.querySelector(".whatsapp-float");

if (whatsappFloat) {
  // Agregar tooltip
  const tooltip = document.createElement("div");
  tooltip.className = "whatsapp-tooltip";
  tooltip.textContent = "¡Reserva tu cita ahora!";
  tooltip.style.cssText = `
        position: absolute;
        right: 70px;
        top: 50%;
        transform: translateY(-50%);
        background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
        color: white;
        padding: 10px 20px;
        border-radius: 25px;
        font-size: 14px;
        font-weight: 600;
        white-space: nowrap;
        box-shadow: 0 5px 20px rgba(37, 211, 102, 0.4);
        opacity: 0;
        pointer-events: none;
        transition: all 0.3s ease;
    `;

  whatsappFloat.appendChild(tooltip);

  whatsappFloat.addEventListener("mouseenter", () => {
    tooltip.style.opacity = "1";
    tooltip.style.right = "75px";
  });

  whatsappFloat.addEventListener("mouseleave", () => {
    tooltip.style.opacity = "0";
    tooltip.style.right = "70px";
  });
}

// ===== LOADING ANIMATION =====
window.addEventListener("load", () => {
  document.body.style.opacity = "0";

  setTimeout(() => {
    document.body.style.transition = "opacity 0.5s ease";
    document.body.style.opacity = "1";
  }, 100);
});

// ===== CURSOR TRAIL EFFECT (Optional Premium Feature) =====
let cursorTrail = [];
const trailLength = 10;

document.addEventListener("mousemove", (e) => {
  // Solo en desktop
  if (window.innerWidth < 968) return;

  cursorTrail.push({ x: e.clientX, y: e.clientY });

  if (cursorTrail.length > trailLength) {
    cursorTrail.shift();
  }
});

// ===== FORM VALIDATION (si se agrega formulario en el futuro) =====
const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validatePhone = (phone) => {
  const re = /^[\d\s\-\+\(\)]+$/;
  return re.test(phone) && phone.replace(/\D/g, "").length >= 10;
};

// ===== INTERSECTION OBSERVER FOR SECTIONS =====
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("section-visible");

        // Actualizar link activo en navbar
        const id = entry.target.getAttribute("id");
        document.querySelectorAll(".nav-link").forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  },
  {
    threshold: 0.3,
  },
);

document.querySelectorAll("section[id]").forEach((section) => {
  sectionObserver.observe(section);
});

// ===== LAZY LOADING IMAGES =====
const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const img = entry.target;
      if (img.dataset.src) {
        img.src = img.dataset.src;
        img.removeAttribute("data-src");
      }
      imageObserver.unobserve(img);
    }
  });
});

document.querySelectorAll("img[data-src]").forEach((img) => {
  imageObserver.observe(img);
});

// ===== PERFORMANCE: Reduce animations on low-end devices =====
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
);

if (prefersReducedMotion.matches) {
  document.documentElement.style.setProperty("--transition-fast", "0s");
  document.documentElement.style.setProperty("--transition-slow", "0s");
}

// ===== EASTER EGG: Console Message =====
console.log(
  "%c✨ Luxe Hair Studio ✨",
  "font-size: 20px; font-weight: bold; color: #D4AF37;",
);
console.log(
  "%cTransformando estilos desde 2010",
  "font-size: 14px; color: #CCCCCC;",
);
console.log(
  "%c¿Interesado en el código? Contáctanos para proyectos web!",
  "font-size: 12px; color: #E94560;",
);

// ===== ACCESSIBILITY: Skip to main content =====
const skipLink = document.createElement("a");
skipLink.href = "#servicios";
skipLink.className = "skip-to-main";
skipLink.textContent = "Saltar al contenido principal";
skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 0;
    background: var(--primary);
    color: var(--dark);
    padding: 8px 16px;
    text-decoration: none;
    z-index: 10000;
    transition: top 0.3s;
`;

skipLink.addEventListener("focus", () => {
  skipLink.style.top = "0";
});

skipLink.addEventListener("blur", () => {
  skipLink.style.top = "-40px";
});

document.body.insertBefore(skipLink, document.body.firstChild);

// ===== ANALYTICS TRACKING (preparado para futura implementación) =====
const trackEvent = (category, action, label) => {
  // Placeholder para Google Analytics o similar
  console.log(`Event: ${category} - ${action} - ${label}`);
};

// Track clicks en botones de WhatsApp
document.querySelectorAll('a[href^="https://wa.me"]').forEach((link) => {
  link.addEventListener("click", () => {
    trackEvent("Contact", "WhatsApp Click", link.textContent.trim());
  });
});

// Track clicks en servicios
document.querySelectorAll(".service-card").forEach((card, index) => {
  card.addEventListener("click", () => {
    const serviceName = card.querySelector("h3").textContent;
    trackEvent("Services", "Service View", serviceName);
  });
});

// ===== CONSOLE ART =====
console.log(`
    ╔══════════════════════════════════════╗
    ║     🎨 LUXE HAIR STUDIO 🎨          ║
    ║  ---------------------------------- ║
    ║    Premium Hair Salon Website       ║
    ║    Built with ❤️ and JavaScript    ║
    ╚══════════════════════════════════════╝
`);
