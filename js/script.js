// Mobile navigation toggle
const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector(".main-nav");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });

  // Close nav when a link is clicked (mobile)
  mainNav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      mainNav.classList.remove("open");
    }
  });
}

// Intersection Observer for reveal animations
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && revealEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  // Fallback: show all
  revealEls.forEach((el) => el.classList.add("visible"));
}

// Dynamic year in footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Product "Enquire on WhatsApp" buttons -> open WhatsApp with message
const productButtons = document.querySelectorAll("[data-action='whatsapp']");
productButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const productName = btn.closest(".product-card")?.querySelector("h3")?.textContent?.trim() || "Product enquiry";
    const msg = encodeURIComponent(
      `Hi Bamura Toys, I would like to know more about: ${productName}`
    );
    const url = `https://wa.me/917305554851?text=${msg}`;
    window.open(url, "_blank");
  });
});