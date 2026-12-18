const typedTarget = document.querySelector(".text");
if (typedTarget && window.Typed) {
  new Typed(".text", {
    strings: [
      "Web Developer",
      "Frontend Developer",
      "Full Stack Developer",
      "MERN Developer",
    ],
    typeSpeed: 90,
    backSpeed: 60,
    backDelay: 1200,
    loop: true,
  });
}

const hamburger = document.querySelector(".hamburger");
const mobileMenu = document.querySelector(".mobile-menu");
const bars = hamburger ? hamburger.querySelector("i") : null;

function setMenuState(open) {
  if (!mobileMenu || !hamburger) return;
  mobileMenu.classList.toggle("mobile-menu-active", open);
  hamburger.setAttribute("aria-expanded", String(open));
  hamburger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  if (bars) {
    bars.classList.toggle("fa-bars", !open);
    bars.classList.toggle("fa-xmark", open);
  }
}

if (hamburger && mobileMenu) {
  hamburger.addEventListener("click", () => {
    setMenuState(!mobileMenu.classList.contains("mobile-menu-active"));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  document.addEventListener("click", (event) => {
    if (
      mobileMenu.classList.contains("mobile-menu-active") &&
      !mobileMenu.contains(event.target) &&
      !hamburger.contains(event.target)
    ) {
      setMenuState(false);
    }
  });
}

const topBtn = document.querySelector(".top");
window.addEventListener("scroll", () => {
  if (!topBtn) return;
  topBtn.classList.toggle("visible", window.scrollY > 400);
});

const skillBars = document.querySelectorAll(".progress-in");
if ("IntersectionObserver" in window) {
  const skillObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const bar = entry.target;
        bar.style.width = `${bar.dataset.width || 0}%`;
        observer.unobserve(bar);
      });
    },
    { threshold: 0.4 }
  );
  skillBars.forEach((bar) => skillObserver.observe(bar));
} else {
  skillBars.forEach((bar) => {
    bar.style.width = `${bar.dataset.width || 0}%`;
  });
}

const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = contactForm.querySelector(".form-status");
    if (status) {
      status.textContent = "Thanks, Vansh will get back to you shortly.";
    }
    contactForm.reset();
  });
}

if (window.gsap) {
  const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
  tl.from(".navbar", { y: -24, opacity: 0, duration: 0.5 })
    .from(".home-content", { x: -28, opacity: 0, duration: 0.6 }, "-=0.15")
    .from(".home-img", { x: 28, opacity: 0, duration: 0.6 }, "-=0.45");
}
