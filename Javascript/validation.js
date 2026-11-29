const form = document.getElementById('form')
const firstname_input = document.getElementById('firstname-input')
const email_input = document.getElementById('email-input')
const password_input = document.getElementById('password-input')
const repeat_password_input = document.getElementById('repeat-password-input')
const error_message = document.getElementById('error-message')

form.addEventListener('submit', (e) => {
    let errors = []
    if (firstname_input && repeat_password_input) {
        errors = getSignupFormErrors(firstname_input.value, email_input.value, password_input.value, repeat_password_input.value)
    } else {
        errors = getLoginFormErrors(email_input.value, password_input.value)
    }

    if (errors.length > 0) {
        e.preventDefault()
        error_message.innerText = errors.join(". ")
    } else {
        error_message.innerText = ''
        if (!firstname_input) {
            e.preventDefault()
            window.location.href = 'index.html'
        }
    }
})

function getSignupFormErrors(firstname, email, password, repeatPassword) {
    let errors = []

    firstname = firstname.trim()
    email = email.trim()
    password = password.trim()
    repeatPassword = repeatPassword.trim()

    firstname_input.parentElement.classList.toggle('incorrect', !firstname)
    email_input.parentElement.classList.toggle('incorrect', !email)
    password_input.parentElement.classList.toggle('incorrect', !password)
    repeat_password_input.parentElement.classList.toggle('incorrect', !repeatPassword || password !== repeatPassword)

    if (!firstname) {
        errors.push('Firstname is required')
    }
    if (!email) {
        errors.push('Email is required')
    }
    if (!password) {
        errors.push('Password is required')
    }
    if (!repeatPassword) {
        errors.push('Repeat password is required')
    } else if (password !== repeatPassword) {
        errors.push('Passwords do not match')
    }
    if(password.length < 8){
        errors.push('Password must have at least 8 charecters')
        password_input.parentElement.classList.add('incorrect')
    }

    if(password !== repeatPassword){
        errors.push('Password does not math repeated password')
        password_input.parentElement.classList.add('incorrect')
        repeat_password_input.parentElement.classList.add('incorrect')
    }

    return errors
}



function getLoginFormErrors(email, password){
    let errors = []
 
    email_input.parentElement.classList.toggle('incorrect', !email)
    password_input.parentElement.classList.toggle('incorrect', !password)

     if (!email) {
        errors.push('Email is required')
    }
    if (!password) {
        errors.push('Password is required')
    }

    return errors;
}

const allInputs = [firstname_input, email_input, password_input, repeat_password_input].filter(input => input != null)

allInputs.forEach(input => {
    input.addEventListener('input', () => {
        input.parentElement.classList.remove('incorrect')
        error_message.innerText = ''
    })
})

 
