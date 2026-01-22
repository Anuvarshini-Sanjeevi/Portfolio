/* =========================
   Portfolio Script (Full)
========================= */

/* Cursor trail */
const cursorTrail = [];
const trailCount = 12;

(function createCursorTrail() {
  const canHover = window.matchMedia && window.matchMedia("(hover: hover)").matches;
  if (!canHover) return;

  for (let i = 0; i < trailCount; i++) {
    const trail = document.createElement("div");
    trail.className = "cursor-trail";
    document.body.appendChild(trail);
    cursorTrail.push({ el: trail, index: i });
  }

  document.addEventListener("mousemove", (e) => {
    cursorTrail.forEach((trail, i) => {
      trail.el.style.left = (e.clientX - (trail.index * 8)) + "px";
      trail.el.style.top = (e.clientY - (trail.index * 8)) + "px";
      trail.el.style.opacity = Math.max(0, 0.8 - (i / trailCount));
      trail.el.style.width = (4 + i * 0.5) + "px";
      trail.el.style.height = (4 + i * 0.5) + "px";
    });
  });
})();

/* Smooth scrolling ONLY for internal hash links */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const href = anchor.getAttribute("href");
    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });

    document.querySelector(".nav-menu")?.classList.remove("active");
  });
});

/* Navbar effects */
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;

  if (window.scrollY > 100) {
    navbar.style.background = "rgba(0,0,0,0.98)";
    navbar.style.backdropFilter = "blur(20px)";
    navbar.style.webkitBackdropFilter = "blur(20px)";
    navbar.style.boxShadow = "0 10px 40px rgba(0,0,0,0.5)";
  } else {
    navbar.style.background = "rgba(0,0,0,0.9)";
    navbar.style.backdropFilter = "blur(14px)";
    navbar.style.webkitBackdropFilter = "blur(14px)";
    navbar.style.boxShadow = "none";
  }
});

/* Hamburger toggle (click + keyboard) */
function toggleMenu() {
  document.querySelector(".nav-menu")?.classList.toggle("active");
}

const hamburger = document.querySelector(".hamburger");
hamburger?.addEventListener("click", toggleMenu);
hamburger?.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    toggleMenu();
  }
});

/* Scroll reveal */
const observerOptions = { threshold: 0.15, rootMargin: "0px 0px -100px 0px" };

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    if (entry.target.matches("section h2")) entry.target.classList.add("animate");
    if (entry.target.classList.contains("skill-badge")) entry.target.classList.add("animate");
    if (entry.target.classList.contains("project-card")) entry.target.classList.add("animate");

    revealObserver.unobserve(entry.target);
  });
}, observerOptions);

document.querySelectorAll("section h2, .skill-badge, .project-card").forEach((el) => {
  revealObserver.observe(el);
});

/* Hero parallax */
let ticking = false;
function updateHeroParallax() {
  const heroBg = document.querySelector(".hero-bg-animation");
  if (heroBg) {
    const scrolled = window.pageYOffset;
    heroBg.style.transform = `translateY(${scrolled * 0.6}px) scale(1.1)`;
  }
  ticking = false;
}
window.addEventListener("scroll", () => {
  if (!ticking) {
    requestAnimationFrame(updateHeroParallax);
    ticking = true;
  }
});

/* CTA hover pulse */
const ctaBtn = document.querySelector(".cta-btn");
if (ctaBtn) {
  ctaBtn.addEventListener("mouseenter", () => (ctaBtn.style.animation = "pulse 1.5s infinite"));
  ctaBtn.addEventListener("mouseleave", () => (ctaBtn.style.animation = "none"));
}

/* 3D tilt on skill cards (desktop only) */
(function skillTilt() {
  const canHover = window.matchMedia && window.matchMedia("(hover: hover)").matches;
  if (!canHover) return;

  document.querySelectorAll(".skill-badge").forEach((badge) => {
    badge.addEventListener("mousemove", (e) => {
      const rect = badge.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;

      badge.style.transform =
        `translateY(-18px) translateZ(24px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;
    });

    badge.addEventListener("mouseleave", () => {
      badge.style.transform = "";
    });
  });
})();

/* Contact form (demo) */
document.querySelector(".contact-form")?.addEventListener("submit", (e) => {
  e.preventDefault();

  const form = e.target;
  const data = Object.fromEntries(new FormData(form).entries());

  const nameValue = (data.name || "Anuvarshini").toString().trim();
  const msgValue = (data.message || "").toString().trim();

  alert(`Thank you, ${nameValue}! Message received: "${msgValue.substring(0, 60)}..." (Demo)`);

  form.reset();
  document.querySelector("#home")?.scrollIntoView({ behavior: "smooth" });
});

/* Page load fade-in */
window.addEventListener("load", () => {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.8s ease";
  setTimeout(() => (document.body.style.opacity = "1"), 100);
});
