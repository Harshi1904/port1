/* =========================================================
   Portfolio — main.js (ES6, no dependencies)
   Loader · Theme · Nav · Typing · Counters · Reveal
   Skill bars · Project filter · Particles · Contact form
   ========================================================= */

/* ---------- Loading screen ---------- */
window.addEventListener("load", () => {
  document.getElementById("loader")?.classList.add("hide");
});

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Dark / Light mode ---------- */
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") document.body.classList.add("light");
syncThemeIcon();

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("theme", document.body.classList.contains("light") ? "light" : "dark");
  syncThemeIcon();
});

function syncThemeIcon() {
  const light = document.body.classList.contains("light");
  themeToggle.innerHTML = light
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';
}

/* ---------- Navbar: glass on scroll + mobile menu ---------- */
const navbar = document.getElementById("navbar");
const mobileMenu = document.getElementById("mobile-menu");
const toTop = document.getElementById("to-top");

document.getElementById("menu-toggle").addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});
mobileMenu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => mobileMenu.classList.remove("open"))
);

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
  toTop.classList.toggle("show", window.scrollY > 500);
  highlightActiveLink();
});

toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* Active nav link */
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav-links a")];
function highlightActiveLink() {
  const y = window.scrollY + 120;
  let current = "";
  sections.forEach((s) => {
    if (y >= s.offsetTop) current = s.id;
  });
  navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${current}`));
}

/* ---------- Typing animation (Typed.js style) ---------- */
(() => {
  const el = document.getElementById("typed");
  if (!el) return;
  const words = ["Software Developer", "DevOps Engineer", "Python Developer", "Web Developer"];
  let w = 0;
  let i = 0;
  let deleting = false;

  const tick = () => {
    const word = words[w];
    i += deleting ? -1 : 1;
    el.textContent = word.slice(0, i);

    let delay = deleting ? 45 : 90;
    if (!deleting && i === word.length) {
      delay = 1400;
      deleting = true;
    } else if (deleting && i === 0) {
      deleting = false;
      w = (w + 1) % words.length;
      delay = 300;
    }
    setTimeout(tick, delay);
  };
  tick();
})();

/* ---------- Scroll reveal (AOS style) + counters + skill bars ---------- */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add("in-view");

      // animate any counters inside
      el.querySelectorAll("[data-count]").forEach(runCounter);
      // animate any skill bars inside
      el.querySelectorAll(".bar > i").forEach((bar) => {
        bar.style.width = `${bar.dataset.level}%`;
      });

      observer.unobserve(el);
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));

/* Animated counters */
function runCounter(node) {
  const target = parseFloat(node.dataset.count);
  const decimals = parseInt(node.dataset.decimals || "0", 10);
  const suffix = node.dataset.suffix || "";
  const duration = 1400;
  const start = performance.now();

  const step = (now) => {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    node.textContent = (target * eased).toFixed(decimals) + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- Project filtering ---------- */
document.querySelectorAll(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    document.querySelectorAll(".project").forEach((card) => {
      card.classList.toggle("hidden", f !== "all" && card.dataset.category !== f);
    });
  });
});

/* ---------- Particles background (lightweight canvas) ---------- */
(() => {
  const canvas = document.getElementById("particles");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  let particles = [];

  const resize = () => {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const count = Math.min(90, Math.floor(canvas.width / 16));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 0.6,
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const light = document.body.classList.contains("light");
    const rgb = light ? "68,83,230" : "140,155,255";

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb},0.6)`;
      ctx.fill();
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d = Math.hypot(dx, dy);
        if (d < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${rgb},${0.16 * (1 - d / 120)})`;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  };

  window.addEventListener("resize", resize);
  resize();
  draw();
})();

/* ---------- Contact form ----------
   Optional EmailJS: uncomment the script tag below in index.html
   <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>
   then fill in the three IDs here.
------------------------------------ */
const EMAILJS = { publicKey: "", serviceId: "", templateId: "" };

const form = document.getElementById("contact-form");
const note = document.getElementById("form-note");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());

  if (!data.name || !data.email || !data.subject || !data.message) {
    note.textContent = "Please fill in every field before sending.";
    return;
  }

  // EmailJS path
  if (window.emailjs && EMAILJS.publicKey && EMAILJS.serviceId && EMAILJS.templateId) {
    try {
      note.textContent = "Sending...";
      window.emailjs.init({ publicKey: EMAILJS.publicKey });
      await window.emailjs.send(EMAILJS.serviceId, EMAILJS.templateId, data);
      note.textContent = "Thanks! Your message has been sent.";
      form.reset();
      return;
    } catch (err) {
      note.textContent = "Sending failed — opening your email app instead.";
    }
  }

  // mailto fallback
  const body = `Name: ${data.name}%0D%0AEmail: ${data.email}%0D%0A%0D%0A${encodeURIComponent(
    data.message
  )}`;
  window.location.href = `mailto:harshichowdary19@gmail.com?subject=${encodeURIComponent(
    data.subject
  )}&body=${body}`;
});

/* ---------- PWA service worker ---------- */
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
