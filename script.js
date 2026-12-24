// Dark/Light Mode
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  themeToggle.textContent = isDark ? "☀️ Light mode" : "🌙 Dark mode";
});

// Contact form email validation
const contactForm = document.getElementById("contactForm");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");
const formSuccess = document.getElementById("formSuccess");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "") {
    emailError.textContent = "Please enter your email address.";
    formSuccess.textContent = "";
    emailInput.focus();
  } else if (!emailPattern.test(email)) {
    emailError.textContent = "Please enter a valid email address.";
    formSuccess.textContent = "";
    emailInput.focus();
  } else {
    emailError.textContent = "";
    formSuccess.textContent = "Your form has been checked successfully!";
  }
});

// Back to Top button appears after scrolling
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 250) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
