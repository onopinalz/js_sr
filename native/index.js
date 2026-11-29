const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailerror');
const passwordError = document.getElementById('passworderror');
const submitBtn = document.getElementById('submitbtn');

const correctEmail = 'correct@mail.ru';
const correctPassword = '1234';

window.addEventListener('load', function() {
    const savedEmail = localStorage.getItem('savedEmail');
    if (savedEmail) {
        emailInput.value = savedEmail;
    }
});

function checkEmail(email) {
    return email.includes('@');
}

const checkPassword = (password) => {
    return password.length >= 4;
};

submitBtn.addEventListener('click', function(event) {
    event.preventDefault();
    
    const email = emailInput.value;
    const password = passwordInput.value;
    
    emailError.textContent = '';
    passwordError.textContent = '';
     
    if (!checkEmail(email)) {
        emailError.textContent = 'Введите корректный email';
    }
    
    if (!checkPassword(password)) {
        passwordError.textContent = 'Пароль должен содержать хотя бы 4 символа';
    }

    if (email === correctEmail && password === correctPassword) {
        localStorage.setItem('savedEmail', email);
        alert('Вы вошли в систему');
    } else if (checkEmail(email) && checkPassword(password)) {
        emailError.textContent = 'Неверный логин или пароль';
    }
});

emailInput.addEventListener('input', function() {
    emailError.textContent = '';
});

passwordInput.addEventListener('input', function() {
    passwordError.textContent = '';
});