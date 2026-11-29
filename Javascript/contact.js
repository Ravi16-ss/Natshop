const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitButton = document.getElementById("submit-button");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const fields = [...contactForm.querySelectorAll("[required]")];
    let isValid = true;

    fields.forEach(function (field) {
        const invalid = !field.value.trim() || (field.type === "email" && !field.validity.valid);
        field.classList.toggle("invalid", invalid);
        if (invalid) {
            isValid = false;
        }
    });

    if (!isValid) {
        formStatus.className = "form-status error";
        formStatus.textContent = "Please complete all required fields with valid information.";
        return;
    }

    submitButton.disabled = true;
    formStatus.className = "form-status";
    formStatus.textContent = "Sending your message...";

    const message = Object.fromEntries(new FormData(contactForm).entries());

    try {
        const apiUrl = window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost"
            ? "/api/contact"
            : "http://127.0.0.1:3000/api/contact";

        const response = await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(message)
        });
        const responseText = await response.text();
        let result = {};

        if (responseText) {
            try {
                result = JSON.parse(responseText);
            } catch (error) {
                throw new Error("The server returned an invalid response. Please try again.");
            }
        }

        if (!response.ok) {
            throw new Error(result.error || "Unable to send your message. Please try again.");
        }

        contactForm.reset();
        formStatus.className = "form-status success";
        formStatus.textContent = "Thank you! Your message has been sent successfully.";
    } catch (error) {
        formStatus.className = "form-status error";
        formStatus.textContent = error.message;
    } finally {
        submitButton.disabled = false;
    }
});

contactForm.querySelectorAll("input, textarea").forEach(function (field) {
    field.addEventListener("input", function () {
        field.classList.remove("invalid");
    });
});
