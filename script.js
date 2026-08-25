const passwordInput = document.getElementById("password");

const togglePassword =
    document.getElementById("togglePassword");

const strengthBar =
    document.getElementById("strengthBar");

const strengthText =
    document.getElementById("strengthText");

const lengthCheck =
    document.getElementById("length");

const uppercaseCheck =
    document.getElementById("uppercase");

const lowercaseCheck =
    document.getElementById("lowercase");

const numberCheck =
    document.getElementById("number");

const specialCheck =
    document.getElementById("special");


passwordInput.addEventListener("input", checkPassword);


togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

        togglePassword.textContent = "🙈";

    } else {

        passwordInput.type = "password";

        togglePassword.textContent = "👁️";

    }

});


function checkPassword() {

    const password = passwordInput.value;

    let score = 0;


    // Check length
    if (password.length >= 8) {

        score++;

        lengthCheck.textContent =
            "✅ At least 8 characters";

    } else {

        lengthCheck.textContent =
            "❌ At least 8 characters";

    }


    // Check uppercase
    if (/[A-Z]/.test(password)) {

        score++;

        uppercaseCheck.textContent =
            "✅ At least one uppercase letter";

    } else {

        uppercaseCheck.textContent =
            "❌ At least one uppercase letter";

    }


    // Check lowercase
    if (/[a-z]/.test(password)) {

        score++;

        lowercaseCheck.textContent =
            "✅ At least one lowercase letter";

    } else {

        lowercaseCheck.textContent =
            "❌ At least one lowercase letter";

    }


    // Check number
    if (/[0-9]/.test(password)) {

        score++;

        numberCheck.textContent =
            "✅ At least one number";

    } else {

        numberCheck.textContent =
            "❌ At least one number";

    }


    // Check special character
    if (/[^A-Za-z0-9]/.test(password)) {

        score++;

        specialCheck.textContent =
            "✅ At least one special character";

    } else {

        specialCheck.textContent =
            "❌ At least one special character";

    }


    // Display strength
    if (password.length === 0) {

        strengthBar.style.width = "0%";

        strengthText.textContent =
            "Enter a password";

    }

    else if (score <= 1) {

        strengthBar.style.width = "20%";

        strengthText.textContent =
            "Very Weak";

    }

    else if (score === 2) {

        strengthBar.style.width = "40%";

        strengthText.textContent =
            "Weak";

    }

    else if (score === 3) {

        strengthBar.style.width = "60%";

        strengthText.textContent =
            "Medium";

    }

    else if (score === 4) {

        strengthBar.style.width = "80%";

        strengthText.textContent =
            "Strong";

    }

    else {

        strengthBar.style.width = "100%";

        strengthText.textContent =
            "Very Strong";

    }

}