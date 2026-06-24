// Page Loading Animation

window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});

// Navbar Shadow Effect

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 0 25px rgba(255,60,0,0.5)";
    } else {
        header.style.boxShadow = "none";
    }

});

// Reservation Form

const reservationForm = document.querySelector(".reservation-form");

reservationForm.addEventListener("submit", function(e){

    e.preventDefault();

    alert(
        "Thank You! Your table reservation request has been received successfully."
    );

    reservationForm.reset();

});

// Menu Cards Animation

const menuCards = document.querySelectorAll(".menu-card");

menuCards.forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-10px)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0px)";
    });

});

// Special Dishes Animation

const specialCards = document.querySelectorAll(".special-card");

specialCards.forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.transform = "scale(1.03)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "scale(1)";
    });

});

// Smooth Reveal Animation

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });

});

document.querySelectorAll("section").forEach(section => {
    observer.observe(section);
});

console.log("Royal Bites Restaurant Loaded Successfully");
