// Business logic of the BMI calculator (no Express code here)

// Converts a form value to a number and checks that it is a finite number > 0.
// Returns the number, or null if the value is invalid.
function parsePositiveNumber(value) {
    if (value === undefined || value === null || String(value).trim() === '') {
        return null;
    }
    const number = Number(value);
    if (!Number.isFinite(number) || number <= 0) {
        return null;
    }
    return number;
}

// BMI = weight (kg) / height^2 (m)
function calculateBMI(weightKg, heightM) {
    return weightKg / (heightM * heightM);
}

// Returns the category name and a CSS class used for color-coding
function getBMICategory(bmi) {
    if (bmi < 18.5) {
        return { name: 'Underweight', cssClass: 'underweight' };
    }
    if (bmi < 25) {
        return { name: 'Normal weight', cssClass: 'normal' };
    }
    if (bmi < 30) {
        return { name: 'Overweight', cssClass: 'overweight' };
    }
    return { name: 'Obese', cssClass: 'obese' };
}

module.exports = { parsePositiveNumber, calculateBMI, getBMICategory };
