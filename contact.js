const form = document.querySelector('form');

const fields = {
    name: document.querySelector('input[type="text"]'),
    email: document.querySelector('input[type="email"]'),
    subject: document.querySelectorAll('input[type="text"]')[1],
    message: document.querySelector('textarea')
};

function showError(input, msg) {
    input.classList.add('input-error');
    input.classList.remove('input-success');
    let err = input.parentElement.querySelector('.error-msg');
    if (!err) {
        err = document.createElement('span');
        err.className = 'error-msg';
        input.parentElement.appendChild(err);
    }
    err.textContent = msg;
}

function showSuccess(input) {
    input.classList.remove('input-error');
    input.classList.add('input-success');
    const err = input.parentElement.querySelector('.error-msg');
    if (err) err.remove();
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateField(input, value) {
    if (!value.trim()) {
        showError(input, 'This field is required.');
        return false;
    }
    if (input === fields.email && !validateEmail(value)) {
        showError(input, 'Enter a valid email address.');
        return false;
    }
    if (input === fields.name && value.trim().length < 2) {
        showError(input, 'Name must be at least 2 characters.');
        return false;
    }
    if (input === fields.message && value.trim().length < 10) {
        showError(input, 'Message must be at least 10 characters.');
        return false;
    }
    showSuccess(input);
    return true;
}

Object.values(fields).forEach(input => {
    input.addEventListener('blur', () => validateField(input, input.value));
    input.addEventListener('input', () => {
        if (input.classList.contains('input-error')) {
            validateField(input, input.value);
        }
    });
});

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const valid = Object.values(fields).map(input => validateField(input, input.value));

    if (valid.every(Boolean)) {
        const btn = form.querySelector('.btn-send');
        btn.innerHTML = '✓ Message Sent!';
        btn.style.background = 'linear-gradient(135deg, #16a34a, #22c55e)';
        btn.disabled = true;

        setTimeout(() => {
            form.reset();
            Object.values(fields).forEach(input => {
                input.classList.remove('input-success', 'input-error');
            });
            btn.innerHTML = '<i class="bi bi-send me-2"></i> Send Message';
            btn.style.background = '';
            btn.disabled = false;
        }, 3000);
    }
});
