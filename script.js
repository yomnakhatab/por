/* =========================================================
   PORTFOLIO SCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initAOS();
  initHeroCanvas();
  initNavbar();
  initMobileMenu();
  initActiveNav();
  initScrollProgress();
  initScrollTop();
  initSmoothScroll();
  initContactForm();
  document.getElementById("year").textContent = new Date().getFullYear();
});

/* ---------------------------------------------------------
   1. LOADER
   --------------------------------------------------------- */
function initLoader() {
  const loader = document.getElementById("loader");
  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hidden");
      document.body.style.overflow = "auto";
    }, 700);
  });
  document.body.style.overflow = "hidden";
}

/* ---------------------------------------------------------
   2. AOS INIT
   --------------------------------------------------------- */
function initAOS() {
  if (window.AOS) {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
    });
  }
}

/* ---------------------------------------------------------
   3. HERO ANIMATED BACKGROUND (canvas gradient blobs)
   --------------------------------------------------------- */
function initHeroCanvas() {
  const canvas = document.getElementById("heroCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const hero = canvas.closest(".hero");
  let w, h, dpr;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const blobs = [
    { x: 0.18, y: 0.28, r: 260, color: "59,130,246", speed: 0.0006, angle: 0 },
    { x: 0.82, y: 0.22, r: 220, color: "59,130,246", speed: 0.0008, angle: 2 },
    { x: 0.65, y: 0.78, r: 280, color: "11,12,16", speed: 0.0005, angle: 4 },
  ];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = hero.offsetWidth;
    h = hero.offsetHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    blobs.forEach((b) => {
      const angle = b.angle + t * b.speed;
      const ox = Math.cos(angle) * 40;
      const oy = Math.sin(angle) * 40;
      const cx = b.x * w + ox;
      const cy = b.y * h + oy;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, b.r);
      grad.addColorStop(0, `rgba(${b.color},0.16)`);
      grad.addColorStop(1, `rgba(${b.color},0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, b.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function loop(t) {
    draw(t);
    if (!prefersReduced) requestAnimationFrame(loop);
  }

  resize();
  window.addEventListener("resize", resize);

  if (prefersReduced) {
    draw(0);
  } else {
    requestAnimationFrame(loop);
  }
}

/* ---------------------------------------------------------
   4. STICKY NAVBAR
   --------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const toggle = () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  };
  toggle();
  window.addEventListener("scroll", toggle, { passive: true });
}

/* ---------------------------------------------------------
   5. MOBILE MENU
   --------------------------------------------------------- */
function initMobileMenu() {
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("open");
    navLinks.classList.toggle("mobile-open");
  });

  navLinks.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.classList.remove("open");
      navLinks.classList.remove("mobile-open");
    });
  });
}

/* ---------------------------------------------------------
   6. ACTIVE NAV WHILE SCROLLING
   --------------------------------------------------------- */
function initActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.dataset.section === id);
          });
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---------------------------------------------------------
   7. SCROLL PROGRESS BAR
   --------------------------------------------------------- */
function initScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = pct + "%";
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

/* ---------------------------------------------------------
   8. SCROLL TO TOP BUTTON
   --------------------------------------------------------- */
function initScrollTop() {
  const btn = document.getElementById("scrollTop");
  const toggle = () => btn.classList.toggle("visible", window.scrollY > 500);
  toggle();
  window.addEventListener("scroll", toggle, { passive: true });
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------------------------------------------------------
   9. SMOOTH SCROLL FOR ANCHOR LINKS
   --------------------------------------------------------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (targetId.length <= 1) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const navHeight = document.getElementById("navbar").offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight + 1;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
}

/* ---------------------------------------------------------
   10. CONTACT FORM (front-end only demo submission)
   --------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
    submitBtn.disabled = true;

    setTimeout(() => {
      status.textContent = "Thanks for reaching out! I'll get back to you soon.";
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      form.reset();

      setTimeout(() => {
        status.textContent = "";
      }, 5000);
    }, 1000);
  });
}