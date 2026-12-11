// Builds the HTML page. Used by both GET / (empty form) and POST /calculate-bmi (form + result).

// Escape user input before putting it into HTML (protection against XSS)
function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function renderPage({ weight = '', height = '', error = null, result = null } = {}) {
    let messageBlock = '';

    if (error) {
        messageBlock = `<div class="message error">${escapeHtml(error)}</div>`;
    } else if (result) {
        messageBlock = `
        <div class="result ${result.category.cssClass}">
            <p class="result-label">Your BMI</p>
            <p class="result-value">${result.bmi}</p>
            <p class="result-category">${result.category.name}</p>
        </div>`;
    }

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>BMI Calculator</title>
    <link rel="stylesheet" href="/css/style.css">
</head>
<body>
    <main class="card">
        <h1>BMI Calculator</h1>
        <p class="subtitle">Enter your weight and height to calculate your Body Mass Index.</p>

        <form id="bmi-form" action="/calculate-bmi" method="POST" novalidate>
            <label for="weight">Weight (kg)</label>
            <input type="number" id="weight" name="weight" step="0.1" min="0.1"
                   placeholder="e.g. 70" value="${escapeHtml(weight)}" required>

            <label for="height">Height (m)</label>
            <input type="number" id="height" name="height" step="0.01" min="0.01"
                   placeholder="e.g. 1.75" value="${escapeHtml(height)}" required>

            <div id="client-error" class="message error hidden"></div>

            <button type="submit">Calculate BMI</button>
        </form>

        ${messageBlock}

        <table class="legend">
            <tr><td><span class="dot underweight"></span>Underweight</td><td>&lt; 18.5</td></tr>
            <tr><td><span class="dot normal"></span>Normal weight</td><td>18.5 – 24.9</td></tr>
            <tr><td><span class="dot overweight"></span>Overweight</td><td>25 – 29.9</td></tr>
            <tr><td><span class="dot obese"></span>Obese</td><td>30 and above</td></tr>
        </table>
    </main>

    <script src="/js/validate.js"></script>
</body>
</html>`;
}

module.exports = renderPage;
