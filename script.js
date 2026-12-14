
// Mobile navigation: open the menu and close it after selecting a section.
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("show");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
  menuBtn.innerHTML = isOpen
    ? '<i class="ri-close-line"></i>'
    : '<i class="ri-menu-3-line"></i>';
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.innerHTML = '<i class="ri-menu-3-line"></i>';
  });
});

// Update the top progress bar and navbar while scrolling.
const progress = document.getElementById("progress");
const navbar = document.getElementById("navbar");
const sections = [...document.querySelectorAll("header[id], section[id]")];
const navItems = [...navLinks.querySelectorAll('a[href^="#"]')];

function updatePagePosition() {
  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const percentage = scrollableHeight > 0
    ? (window.scrollY / scrollableHeight) * 100
    : 0;

  progress.style.width = `${percentage}%`;
  navbar.classList.toggle("scrolled", window.scrollY > 40);

  let currentSection = "home";

  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 150) {
      currentSection = section.id;
    }
  });

  navItems.forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${currentSection}`
    );
  });
}

window.addEventListener("scroll", updatePagePosition, { passive: true });
updatePagePosition();

// Typing animation for the roles displayed in the hero section.
const roles = [
  "Software Developer",
  "Software Test Engineer",
  "React.js Developer",
  "Playwright Automation Tester"
];

const typed = document.getElementById("typed");

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeRole() {
  const currentRole = roles[roleIndex];

  typed.textContent = currentRole.slice(0, characterIndex);

  if (!deleting && characterIndex === currentRole.length) {
    deleting = true;
    setTimeout(typeRole, 1300);
    return;
  }

  if (deleting && characterIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
  }

  characterIndex += deleting ? -1 : 1;

  setTimeout(typeRole, deleting ? 38 : 75);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typeRole();
}

// Reveal cards when they enter the viewport.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${(index % 3) * 0.07}s`;
  revealObserver.observe(element);
});

// Add a subtle spotlight effect to glass cards.
document.querySelectorAll(".spot").forEach(card => {
  card.addEventListener("pointermove", event => {
    const bounds = card.getBoundingClientRect();

    card.style.setProperty("--mx", `${event.clientX - bounds.left}px`);
    card.style.setProperty("--my", `${event.clientY - bounds.top}px`);
  });
});

// Move the soft cursor glow on devices with a fine pointer.
const glow = document.getElementById("cursor-glow");

if (window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("pointermove", event => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }, { passive: true });
}

// Gentle 3D tilt on the profile photo.
const avatar = document.querySelector(".avatar");

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  avatar.addEventListener("pointermove", event => {
    const bounds = avatar.getBoundingClientRect();

    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    avatar.style.transform =
      `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  });

  avatar.addEventListener("pointerleave", () => {
    avatar.style.transform = "";
  });
}

// Lightweight animated particle background.
const canvas = document.getElementById("bg");
const context = canvas.getContext("2d");

let canvasWidth = 0;
let canvasHeight = 0;
let particles = [];

function resizeCanvas() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  canvasWidth = window.innerWidth;
  canvasHeight = window.innerHeight;

  canvas.width = canvasWidth * pixelRatio;
  canvas.height = canvasHeight * pixelRatio;

  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  const count = Math.min(
    65,
    Math.floor(canvasWidth * canvasHeight / 24000)
  );

  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvasWidth,
    y: Math.random() * canvasHeight,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35
  }));
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function drawParticles() {
  context.clearRect(0, 0, canvasWidth, canvasHeight);

  particles.forEach((particle, index) => {
    particle.x += particle.vx;
    particle.y += particle.vy;

    if (particle.x < 0 || particle.x > canvasWidth) {
      particle.vx *= -1;
    }

    if (particle.y < 0 || particle.y > canvasHeight) {
      particle.vy *= -1;
    }

    context.beginPath();
    context.arc(particle.x, particle.y, 1.4, 0, Math.PI * 2);
    context.fillStyle = "rgba(0, 212, 255, 0.65)";
    context.fill();

    // Draw subtle links between nearby particles.
    for (let next = index + 1; next < particles.length; next++) {
      const other = particles[next];

      const distance = Math.hypot(
        particle.x - other.x,
        particle.y - other.y
      );

      if (distance < 115) {
        context.beginPath();
        context.moveTo(particle.x, particle.y);
        context.lineTo(other.x, other.y);

        context.strokeStyle =
          `rgba(124, 92, 255, ${0.16 * (1 - distance / 115)})`;

        context.stroke();
      }
    }
  });

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    requestAnimationFrame(drawParticles);
  }
}

drawParticles();

// Keep the footer year current.
document.getElementById("year").textContent =
  new Date().getFullYear();
