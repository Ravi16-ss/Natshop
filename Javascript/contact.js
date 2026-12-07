const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", function (event) {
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

    const formData = new FormData(contactForm);
    const subject = String(formData.get("subject"));
    const body = [
        `Name: ${formData.get("name")}`,
        `Email: ${formData.get("email")}`,
        `Phone: ${formData.get("phone") || "Not provided"}`,
        "",
        String(formData.get("message"))
    ].join("\n");
    const mailtoUrl = `mailto:ssr63261@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    formStatus.className = "form-status";
    formStatus.textContent = "Your email app should open. Send the message there to complete delivery.";
    window.location.href = mailtoUrl;
});

contactForm.querySelectorAll("input, textarea").forEach(function (field) {
    field.addEventListener("input", function () {
        field.classList.remove("invalid");
    });
});
