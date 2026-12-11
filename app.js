const express = require('express');
const path = require('path');
const bmiRoutes = require('./routes/bmi');

const app = express();
const PORT = 3000;

// Parse HTML form submissions (application/x-www-form-urlencoded) into req.body
app.use(express.urlencoded({ extended: true }));
// Parse JSON bodies too (e.g. requests sent from Postman)
app.use(express.json());

// Serve static files (CSS, client-side JS) from the "public" folder
app.use(express.static(path.join(__dirname, 'public')));

// BMI routes: GET / and POST /calculate-bmi
app.use('/', bmiRoutes);

// 404 handler for any other route
app.use((req, res) => {
    res.status(404).send('404 - Page not found');
});

// Error handler (4 arguments): catches errors, e.g. invalid JSON in the request body
app.use((err, req, res, next) => {
    console.error(err.message);
    // A response was already sent, so let Express close the connection
    if (res.headersSent) {
        return next(err);
    }
    res.status(err.status || 500).send('Something went wrong. Please try again.');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
