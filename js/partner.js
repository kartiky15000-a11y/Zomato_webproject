const form = document.getElementById("partnerForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const restaurant = document.getElementById("restaurantName").value.trim();

    const owner = document.getElementById("ownerName").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const address = document.getElementById("address").value.trim();

    const message = document.getElementById("message");

    if (!restaurant || !owner || !email || !phone || !address) {

        message.style.color = "red";
        message.textContent = "Please fill in all required fields.";

        return;

    }

    if (!/^[0-9]{10}$/.test(phone)) {

        message.style.color = "red";
        message.textContent = "Please enter a valid 10-digit phone number.";

        return;

    }

    message.style.color = "green";

    message.textContent =
        "Thank you, " + owner +
        "! Your demo registration has been submitted successfully.";

    form.reset();

});