const loginForm = document.getElementById('loginform');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailerror');
const passwordError = document.getElementById('passworderror');
const rememberCheckbox = document.getElementById('remember');

const correctEmail = 'correct@mail.ru';
const correctPassword = '1234';

function checkEmail(email) {
    return /^\S+@\S+\.\S+$/.test(email);
}

const checkPassword = (password) => {
    return password.length >= 4;
};

function markInvalid(input) {
    input.classList.add('invalid', 'shake');
    input.addEventListener('animationend', () => input.classList.remove('shake'), { once: true });
}

window.addEventListener('load', () => {
    const savedEmail = localStorage.getItem('savedEmail');
    if (savedEmail) {
        emailInput.value = savedEmail;
        rememberCheckbox.checked = true;
    }
});

loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    emailError.textContent = '';
    passwordError.textContent = '';
    emailInput.classList.remove('invalid');
    passwordInput.classList.remove('invalid');

    let valid = true;

    if (!checkEmail(email)) {
        emailError.textContent = 'Введите корректный email';
        markInvalid(emailInput);
        valid = false;
    }

    if (!checkPassword(password)) {
        passwordError.textContent = 'Пароль должен содержать хотя бы 4 символа';
        markInvalid(passwordInput);
        valid = false;
    }

    if (!valid) {
        return;
    }

    if (email === correctEmail && password === correctPassword) {
        if (rememberCheckbox.checked) {
            localStorage.setItem('savedEmail', email);
        } else {
            localStorage.removeItem('savedEmail');
        }
        alert(`Вы вошли в систему как ${email}`);
    } else {
        emailError.textContent = 'Неверный логин или пароль';
        markInvalid(emailInput);
        markInvalid(passwordInput);
    }
});

emailInput.addEventListener('input', () => {
    emailError.textContent = '';
    emailInput.classList.remove('invalid');
});

passwordInput.addEventListener('input', () => {
    passwordError.textContent = '';
    passwordInput.classList.remove('invalid');
});