const header = document.querySelector("#header");
const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");
const themeToggle = document.querySelector("#theme-toggle");
const navItems = [...document.querySelectorAll(".nav-link")];

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
});

menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
});

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") document.body.classList.add("dark");
updateThemeIcon();

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("portfolio-theme", document.body.classList.contains("dark") ? "dark" : "light");
  updateThemeIcon();
});

function updateThemeIcon() {
  themeToggle.innerHTML = document.body.classList.contains("dark")
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const sections = [...document.querySelectorAll("main section[id]")];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navItems.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-40% 0px -55% 0px" });
sections.forEach((section) => sectionObserver.observe(section));

const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project-card");
filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    filter.classList.add("active");
    const category = filter.dataset.filter;
    projects.forEach((project) => {
      project.classList.toggle("hidden", category !== "all" && project.dataset.category !== category);
    });
  });
});

// document.querySelector("#contact-form").addEventListener("submit", (event) => {
//   event.preventDefault();
//   const status = document.querySelector("#form-status");
//   status.textContent = "Thanks! Your message is ready to send.";
//   event.target.reset();
// });

const contactForm = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const submitButton = contactForm.querySelector('button[type="submit"]');

  // Show loading message
  status.textContent = "Sending your message...";
  submitButton.disabled = true;

  try {
    // Send form data through EmailJS
    await emailjs.sendForm(
      "service_dc90oes",
      "template_gun5lc5",
      contactForm,
      {
        publicKey: "iO0xRXT2zMV004c1_"
      }
    );

    // Only show success after EmailJS confirms
    status.textContent = "Message sent successfully! Thank you.";
    
    // Clear the form
    contactForm.reset();

  } catch (error) {
    console.error("Email sending failed:", error);

    status.textContent =
      "Sorry, your message could not be sent. Please try again.";

  } finally {
    submitButton.disabled = false;
  }
});


document.querySelector("#year").textContent = new Date().getFullYear();
