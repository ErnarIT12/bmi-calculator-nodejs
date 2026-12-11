// Client-side validation: stop the form from being sent if inputs are invalid.
// The server validates again, because client-side checks can be bypassed.
const form = document.getElementById('bmi-form');
const errorBox = document.getElementById('client-error');

form.addEventListener('submit', (event) => {
    const weight = Number(form.weight.value);
    const height = Number(form.height.value);
    const errors = [];

    if (form.weight.value.trim() === '' || !Number.isFinite(weight) || weight <= 0) {
        errors.push('Weight must be a positive number.');
    }
    if (form.height.value.trim() === '' || !Number.isFinite(height) || height <= 0) {
        errors.push('Height must be a positive number.');
    }

    if (errors.length > 0) {
        event.preventDefault();
        errorBox.textContent = errors.join(' ');
        errorBox.classList.remove('hidden');
    } else {
        errorBox.classList.add('hidden');
    }
});
