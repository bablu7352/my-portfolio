const menuButton = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");

menuButton.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuButton.textContent = isOpen ? "✕" : "☰";
});

mobileNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

// Portfolio filters
const filterButtons = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    projectCards.forEach(card => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !show);
    });
  });
});

// Project estimate calculator — sample estimates, not a real quotation.
const typeSelect = document.querySelector("#project-type");
const pagesInput = document.querySelector("#pages");
const pagesValue = document.querySelector("#pages-value");
const motionInput = document.querySelector("#motion");
const backendInput = document.querySelector("#backend");
const estimateValue = document.querySelector("#estimate-value");

function updateEstimate() {
  const base = Number(typeSelect.value);
  const pages = Number(pagesInput.value);
  const total = base + Math.max(0, pages - 1) * 1000
    + (motionInput.checked ? 5000 : 0)
    + (backendInput.checked ? 12000 : 0);
  pagesValue.textContent = pages;
  estimateValue.textContent = new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0
  }).format(total);
}
[typeSelect, pagesInput, motionInput, backendInput].forEach(control => {
  control.addEventListener("input", updateEstimate);
});
updateEstimate();

// Frontend-only enquiry form validation. No data is sent or saved yet.
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  const name = document.querySelector("#name").value.trim();
  formStatus.textContent = `Thanks, ${name}! Your form is valid. Backend connection is the next step.`;
  contactForm.reset();
});

document.querySelector("#year").textContent = new Date().getFullYear();
