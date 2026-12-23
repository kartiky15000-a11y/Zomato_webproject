// About Us page JavaScript

document.addEventListener("DOMContentLoaded", function () {

    console.log("About Us page loaded successfully!");

    const cards = document.querySelectorAll(".card, .service-card");

    cards.forEach(function(card) {

        card.addEventListener("click", function() {

            this.classList.toggle("selected");

        });

    });

});