
document.addEventListener('DOMContentLoaded', function () {
    const fadeElements = document.querySelectorAll('.scroll-fade');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -80px 0px'
    });

    fadeElements.forEach(el => observer.observe(el));
});


function handleSubmit(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    clearErrors();

    let isValid = true;

    if (name === '') {
        showError('name', 'Please enter your name');
        isValid = false;
    }

    if (email === '') {
        showError('email', 'Please enter your email');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    }

    if (subject === '') {
        showError('subject', 'Please enter a subject');
        isValid = false;
    }

    if (message === '') {
        showError('message', 'Please write a message');
        isValid = false;
    } else if (message.length < 10) {
        showError('message', 'Message must be at least 10 characters');
        isValid = false;
    }

    if (isValid) {
        showSuccessMessage();
        document.getElementById('contactForm').reset();
    }
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(fieldId, errorMessage) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(fieldId + 'Error');
    field.classList.add('error');
    errorEl.textContent = errorMessage;
    errorEl.classList.add('show');
}

function clearErrors() {
    document.querySelectorAll('.error-message').forEach(m => m.classList.remove('show'));
    document.querySelectorAll('input.error, textarea.error').forEach(f => f.classList.remove('error'));
}

function showSuccessMessage() {
    const msg = document.getElementById('successMessage');
    msg.classList.add('show');
    setTimeout(() => msg.classList.remove('show'), 4000);
}


['name', 'email', 'subject', 'message'].forEach(id => {
    document.getElementById(id).addEventListener('input', function () {
        if (this.classList.contains('error')) {
            this.classList.remove('error');
            document.getElementById(id + 'Error').classList.remove('show');
        }
    });
});
