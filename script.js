
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const formMessage = document.getElementById('formMessage');

// Show / Hide Password
togglePassword.addEventListener('click', function () {
    const isHidden = passwordInput.type === 'password';

    passwordInput.type = isHidden ? 'text' : 'password';
    togglePassword.textContent = isHidden ? 'Hide' : 'Show';

    togglePassword.setAttribute(
        'aria-label',
        isHidden ? 'Hide password' : 'Show password'
    );

    togglePassword.setAttribute('aria-pressed', String(isHidden));
});

// Login Form Validation
loginForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    formMessage.textContent = '';
    formMessage.className = 'form-message';

    if (!email || !password) {
        showMessage('Please fill in all fields.', 'error');
        return;
    }

    if (password.length < 6) {
        showMessage('Password must be at least 6 characters.', 'error');
        return;
    }

    showMessage('Login form submitted successfully!', 'success');
});

function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.classList.add(type);
}
