// Reveal animation

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", reveal);

function reveal() {

    sections.forEach(section => {

        const top = section.getBoundingClientRect().top;
        const height = window.innerHeight;

        if(top < height - 100){
            section.classList.add("show");
        }

    });

}

reveal();


// Resume Button

const button = document.querySelector("button");

button.addEventListener("click", () => {

    window.location.href = "resume.pdf";

});


// Highlight Active Menu

const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => item.style.color = "white");

        link.style.color = "#38bdf8";

    });

});