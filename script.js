// HTML elementai
const exploreBtn = document.getElementById("exploreBtn");
const aboutBtn = document.getElementById("aboutBtn");
const project = document.getElementById("project");
const about = document.getElementById("about");
const contactBtn = document.getElementById("contactBtn");

// Mygtukų funkcijos
exploreBtn.addEventListener("click", function() {
    project.scrollIntoView({ behavior: "smooth" });
});

aboutBtn.addEventListener("click", function() {
    about.scrollIntoView({ behavior: "smooth" });
});

contactBtn. addEventListener("click", function() {
alert("Let's work together!");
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