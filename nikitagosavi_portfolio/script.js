// Personal details — update these values if your contact information changes.
const portfolioDetails = {
  name: "Nikita Gokul Gosavi",
  initials: "NG",
  email: "gosaviniks2006@gmail.com",
  phone: "9022004689",
  linkedin: "https://www.linkedin.com/in/nikita-gosavi-7a057629a/",
  github: "https://github.com/gosaviniks2006-cmyk"
};

document.title = `${portfolioDetails.name} | Developer Portfolio`;
document.querySelectorAll(".logo").forEach(el => el.innerHTML = `${portfolioDetails.initials}<span>.</span>`);
document.getElementById("email-link").href = `mailto:${portfolioDetails.email}`;
document.getElementById("email-text").textContent = portfolioDetails.email;
document.getElementById("phone-link").href = `tel:${portfolioDetails.phone}`;
document.getElementById("phone-text").textContent = portfolioDetails.phone;
document.getElementById("linkedin-link").href = portfolioDetails.linkedin;
document.getElementById("github-link").href = portfolioDetails.github;
document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "✕" : "☰";
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
