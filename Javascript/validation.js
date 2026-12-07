const form = document.getElementById("form");
const firstnameInput = document.getElementById("firstname-input");
const emailInput = document.getElementById("email-input");
const passwordInput = document.getElementById("password-input");
const repeatPasswordInput = document.getElementById("repeat-password-input");
const errorMessage = document.getElementById("error-message");
const successMessage = document.getElementById("success-message");

if (successMessage && new URLSearchParams(window.location.search).has("registered")) {
    successMessage.textContent = "Your account was created. Log in to continue.";
}

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const isSignup = Boolean(firstnameInput && repeatPasswordInput);
    const errors = isSignup
        ? getSignupFormErrors(firstnameInput.value, emailInput.value, passwordInput.value, repeatPasswordInput.value)
        : getLoginFormErrors(emailInput.value, passwordInput.value);

    if (errors.length > 0) {
        errorMessage.textContent = errors.join(". ");
        return;
    }

    errorMessage.textContent = "";
    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;

    try {
        const apiOrigin = window.location.port === "3000"
            ? window.location.origin
            : "http://127.0.0.1:3000";
        const apiPath = isSignup ? "/api/register" : "/api/login";
        const response = await fetch(`${apiOrigin}${apiPath}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: isSignup ? firstnameInput.value.trim() : undefined,
                email: emailInput.value.trim(),
                password: passwordInput.value
            })
        });
        const contentType = response.headers.get("content-type") || "";
        if (!contentType.includes("application/json")) {
            throw new Error("The account service is unavailable. Start the app with npm start and try again.");
        }

        let result;
        try {
            result = await response.json();
        } catch (error) {
            throw new Error("The account service returned an invalid response. Restart the app with npm start and try again.");
        }
        if (!response.ok) {
            throw new Error(result.error || "Unable to process your account. Please try again.");
        }

        window.location.href = isSignup ? "login.html?registered=1" : "Home.html";
    } catch (error) {
        errorMessage.textContent = error.name === "TypeError"
            ? "Cannot connect to the account service. Start the app with npm start and try again."
            : error.message || "Unable to process your account. Please try again.";
        submitButton.disabled = false;
    }
});

function getSignupFormErrors(firstname, email, password, repeatPassword) {
    const errors = [];
    firstname = firstname.trim();
    email = email.trim();

    firstnameInput.parentElement.classList.toggle("incorrect", !firstname);
    emailInput.parentElement.classList.toggle("incorrect", !email);
    passwordInput.parentElement.classList.toggle("incorrect", password.length < 8 || password.length > 128);
    repeatPasswordInput.parentElement.classList.toggle("incorrect", !repeatPassword || password !== repeatPassword);

    if (!firstname) {
        errors.push("Firstname is required");
    }
    if (!email) {
        errors.push("Email is required");
    }
    if (password.length < 8 || password.length > 128) {
        errors.push("Password must be between 8 and 128 characters");
    }
    if (!repeatPassword) {
        errors.push("Repeat password is required");
    } else if (password !== repeatPassword) {
        errors.push("Passwords do not match");
    }

    return errors;
}

function getLoginFormErrors(email, password) {
    const errors = [];
    emailInput.parentElement.classList.toggle("incorrect", !email.trim());
    passwordInput.parentElement.classList.toggle("incorrect", !password);

    if (!email.trim()) {
        errors.push("Email is required");
    }
    if (!password) {
        errors.push("Password is required");
    }

    return errors;
}

const allInputs = [firstnameInput, emailInput, passwordInput, repeatPasswordInput].filter(Boolean);
allInputs.forEach(function (input) {
    input.addEventListener("input", function () {
        input.parentElement.classList.remove("incorrect");
        errorMessage.textContent = "";
    });
});
