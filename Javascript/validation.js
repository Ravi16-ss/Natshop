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
        if (isSignup) {
            await accountStorage.createAccount(firstnameInput.value, emailInput.value, passwordInput.value);
            window.location.href = "login.html?registered=1";
        } else {
            await accountStorage.login(emailInput.value, passwordInput.value);
            window.location.href = "Home.html";
        }
    } catch (error) {
        errorMessage.textContent = error.message || "Unable to process your account. Please try again.";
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
