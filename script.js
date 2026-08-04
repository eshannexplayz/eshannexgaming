// =============================
// EshanNex Gaming v1.0
// =============================

const loader = document.getElementById("loader");
const main = document.getElementById("main");

// Hide website until user enters
main.style.display = "none";

// Tap loader to enter website
loader.addEventListener("click", () => {

    loader.classList.add("hidden");

    setTimeout(() => {

        loader.style.display = "none";
        main.style.display = "";

    }, 700);

});

// Smooth scrolling
document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});

// Fade-in animation
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

},{
    threshold:0.15
});

sections.forEach(section=>{

    section.style.opacity = "0";
    section.style.transform = "translateY(40px)";
    section.style.transition = "all .8s ease";

    observer.observe(section);

});