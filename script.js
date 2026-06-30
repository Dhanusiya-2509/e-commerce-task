/*=====================================
        LOADER
=====================================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    setTimeout(() => {

        loader.style.display = "none";

    }, 500);

});

/*=====================================
        SCROLL PROGRESS BAR
=====================================*/

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar").style.width =
        progress + "%";

});

/*=====================================
        BACK TO TOP BUTTON
=====================================*/

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "flex";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};

/*=====================================
        MOBILE MENU
=====================================*/

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

/*=====================================
        ACTIVE NAVIGATION
=====================================*/

const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

/*=====================================
        SCROLL REVEAL
=====================================*/

const revealElements = document.querySelectorAll(

".hero, .stat-card, .feature-card, .product-card, .category-card, .testimonial-card"

);

const reveal = () => {

    revealElements.forEach(item => {

        const top = item.getBoundingClientRect().top;

        const windowHeight = window.innerHeight;

        if (top < windowHeight - 100) {

            item.classList.add("show");

        }

    });

};

window.addEventListener("scroll", reveal);

reveal();

/*=====================================
        WISHLIST
=====================================*/

const hearts = document.querySelectorAll(".wishlist");

hearts.forEach(icon => {

    icon.addEventListener("click", () => {

        icon.classList.toggle("fa-regular");

        icon.classList.toggle("fa-solid");

        icon.style.color = "#00d9ff";

    });

});

/*=====================================
        NEWSLETTER
=====================================*/

const form = document.querySelector(".newsletter form");

if (form) {

    form.addEventListener("submit", function(e) {

        e.preventDefault();

        alert("🎉 Thank you for subscribing to EasyShop.in!");

        form.reset();

    });

}
/*=====================================
        CUSTOM CURSOR
=====================================*/

const cursor = document.querySelector(".cursor");

const blur = document.querySelector(".cursor-blur");

document.addEventListener("mousemove",(e)=>{

    cursor.style.left=e.clientX+"px";

    cursor.style.top=e.clientY+"px";

    blur.style.left=e.clientX+"px";

    blur.style.top=e.clientY+"px";

});