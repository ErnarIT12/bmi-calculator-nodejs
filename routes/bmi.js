const express = require('express');
const { parsePositiveNumber, calculateBMI, getBMICategory } = require('../utils/bmi');
const renderPage = require('../views/page');

const router = express.Router();

// GET / - show the empty form
router.get('/', (req, res) => {
    res.send(renderPage());
});

// POST /calculate-bmi - validate input, calculate BMI and show the result
router.post('/calculate-bmi', (req, res) => {
    // In Express 5 req.body is undefined when the request has no parsable body
    const { weight, height } = req.body || {};

    // Server-side validation: both values present, finite numbers and > 0
    const weightKg = parsePositiveNumber(weight);
    const heightM = parsePositiveNumber(height);

    if (weightKg === null || heightM === null) {
        return res.status(400).send(renderPage({
            weight,
            height,
            error: 'Please enter valid weight and height: both must be numbers greater than 0.'
        }));
    }

    const bmi = calculateBMI(weightKg, heightM);
    const category = getBMICategory(bmi);

    res.send(renderPage({
        weight,
        height,
        result: { bmi: bmi.toFixed(1), category }
    }));
});

module.exports = router;
