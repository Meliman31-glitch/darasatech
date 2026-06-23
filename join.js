const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || subject === "" || message === "") {
        successMessage.style.color = "red";
        successMessage.textContent = "Please fill in all fields.";
        return;
    }

    successMessage.style.color = "green";
    successMessage.textContent = "Message sent successfully!";

    form.reset();
});