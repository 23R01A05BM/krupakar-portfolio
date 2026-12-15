
// ================= THEME TOGGLE =================

const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
  const isLight = theme === "light";

  document.body.classList.toggle("light", isLight);

  themeToggle.textContent = isLight ? "🌙" : "☀️";

  themeToggle.setAttribute(
    "aria-label",
    isLight ? "Switch to dark mode" : "Switch to light mode"
  );
}

let savedTheme = "dark";

try {
  savedTheme = localStorage.getItem("portfolio-theme") || "dark";
} catch (error) {
  // Continue with the default theme if storage is unavailable.
}

applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const newTheme = document.body.classList.contains("light")
    ? "dark"
    : "light";

  applyTheme(newTheme);

  try {
    localStorage.setItem("portfolio-theme", newTheme);
  } catch (error) {
    // Theme still works without localStorage.
  }
});


// ================= MOBILE NAVIGATION =================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
  navLinks.classList.remove("open");
  menuToggle.textContent = "☰";
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.textContent = isOpen ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".navbar")) {
    closeMenu();
  }
});


// ================= TYPING ANIMATION =================

const typingText = document.getElementById("typingText");

const roles = [
  "AI/ML Enthusiast",
  "Python Developer",
  "Machine Learning Developer",
  "Data Science Enthusiast",
  "Problem Solver"
];

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeRole() {
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typingText.textContent = currentRole.substring(0, charIndex);

  let typingSpeed = isDeleting ? 45 : 90;

  if (!isDeleting && charIndex === currentRole.length) {
    isDeleting = true;
    typingSpeed = 1800;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    typingSpeed = 300;
  }

  setTimeout(typeRole, typingSpeed);
}

if (typingText && !reducedMotion) {
  typingText.textContent = "";
  typeRole();
}


// ================= SCROLL REVEAL =================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reducedMotion) {

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }

      });

    },
    {
      threshold: 0.05
    }
  );

  revealElements.forEach((element) => {
    element.classList.add("pending");
    revealObserver.observe(element);
  });

}


// ================= ACTIVE NAVIGATION =================

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

const navbar = document.querySelector(".navbar");

function updateActiveNavigation() {

  let currentSection = "home";

  const offset = navbar.offsetHeight + 120;

  sections.forEach((section) => {

    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop <= offset) {
      currentSection = section.id;
    }

  });

  // Education has no separate navbar item.
  if (currentSection === "education") {
    currentSection = "projects";
  }

  if (
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 5
  ) {
    currentSection = "contact";
  }

  navigationLinks.forEach((link) => {

    const isActive =
      link.getAttribute("href") === `#${currentSection}`;

    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }

  });

}


// ================= BACK TO TOP =================

const backToTop = document.getElementById("backToTop");

function updateBackToTop() {

  backToTop.classList.toggle(
    "visible",
    window.scrollY > 400
  );

}

backToTop.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: reducedMotion ? "auto" : "smooth"
  });

});


// ================= SCROLL HANDLER =================

let scrollScheduled = false;

window.addEventListener("scroll", () => {

  if (!scrollScheduled) {

    window.requestAnimationFrame(() => {

      updateActiveNavigation();
      updateBackToTop();

      scrollScheduled = false;

    });

    scrollScheduled = true;

  }

}, { passive: true });

updateActiveNavigation();
updateBackToTop();


// ================= DYNAMIC FOOTER YEAR =================

document.getElementById("year").textContent =
  new Date().getFullYear();
