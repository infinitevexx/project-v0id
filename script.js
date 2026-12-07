// HTML elementai
const exploreBtn = document.getElementById("exploreBtn");
const aboutBtn = document.getElementById("aboutBtn");
const project = document.getElementById("project");
const about = document.getElementById("about");
const contactform = document.querySelector (".contact-form")
const menuToggle = document.getElementById ("menuToggle")
const navLinks = document.querySelector (".nav-links")

// Mygtukų funkcijos
exploreBtn.addEventListener("click", function() {
    project.scrollIntoView({ behavior: "smooth" });
});

aboutBtn.addEventListener("click", function() {
    about.scrollIntoView({ behavior: "smooth" });
});

menuToggle.addEventListener("click", function() {
navLinks.classList.toggle("active");
if (navLinks.classList.contains("active")) {
   menuToggle.textContent = "✕";
   menuToggle.setAttribute("aria-expanded", "true");
} else {
    menuToggle.textContent = "☰"; 
     menuToggle.setAttribute("aria-expanded", "false");
}
});
navLinks.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});
contactform.addEventListener("submit", function(event) {
    event.preventDefault();
    const name = document.querySelector ("#name").value; 
    const email = document.querySelector("#email").value;
    const message = document.querySelector("#message").value;

alert("Demo: Form completed. No message was sent.");
 contactform.reset();

      
});




const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
});

reveals.forEach(function(element) {
    observer.observe(element);
});