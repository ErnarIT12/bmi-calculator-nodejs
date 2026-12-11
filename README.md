# Assignment 1: BMI Calculator with Routing in Node.js

**Student:** Yernar Umirgaliyev
**Group:** SE-2508

## Objective

Build a simple BMI (Body Mass Index) calculator web service with Node.js and Express.
The user enters weight and height in an HTML form, the server calculates the BMI,
determines the category and shows a color-coded result on the web page.

## Project structure

```
backend_node_js/
├── app.js               # Express server: middleware, static files, routes, port 3000
├── routes/
│   └── bmi.js           # Routes: GET / and POST /calculate-bmi
├── utils/
│   └── bmi.js           # BMI logic: validation, formula, category
├── views/
│   └── page.js          # Builds the HTML page (form + result / error)
├── public/
│   ├── css/style.css    # Styles, color-coded results, responsive layout
│   └── js/validate.js   # Client-side validation of the form
├── screenshots/         # Screenshots for this report
└── package.json
```

## How to run

```bash
npm install
npm start
```

Then open http://localhost:3000 in the browser.

---

## Step 1: Create a new Node.js project

I checked that Node.js is installed (`node -v`), initialized the project and installed Express:

```bash
npm init -y
npm install express
```

`npm init -y` creates `package.json`, and `npm install express` adds Express to `dependencies`
and downloads it into `node_modules`. I also added a `start` script (`node app.js`) to `package.json`.

**Checking the environment:** `node -v` shows Node.js v26.13.0, `npm -v` shows npm 11.9.0, and
`npm ls express` confirms that Express 5.3.0 is installed in the project.

![Step 1 - Node.js, npm and Express versions](screenshots/step1-npm-init.png)

**Project structure** in the code editor:

![Step 1 - project structure](screenshots/step1-structure.png)

## Step 2: Create an Express server

In `app.js` I create the Express application and start it on port 3000:

```js
const app = express();
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
```

After `npm start` the terminal shows `Server is running on http://localhost:3000`, and the page opens in the browser:

![Step 2 - server is running](screenshots/step2-server-running.png)

## Step 3: Middleware and request parsing

```js
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
```

- `express.urlencoded` parses the HTML form data (`weight=70&height=1.75`), so the values are available in `req.body`.
- `express.json` also parses JSON bodies, so the endpoint can be tested from Postman.
- `express.static` serves CSS and client-side JavaScript from the `public` folder.
- The routes are moved to a separate router (`routes/bmi.js`) and connected with `app.use('/', bmiRoutes)`.
- Any unknown URL returns `404 - Page not found`, and an error-handling middleware returns a short message
  instead of a stack trace (for example, for broken JSON).

The full `app.js` file:

![Step 3 - middleware in app.js](screenshots/step3-middleware.png)

## Step 4: BMI calculator endpoints

**GET /** renders the HTML form with two inputs (weight in kg, height in m).

![Step 4 - GET / form](screenshots/01-form.png)

**POST /calculate-bmi** reads `weight` and `height` from `req.body`, validates them, calculates the BMI and
sends back the page with the result.

**Server-side validation** (`parsePositiveNumber` in `utils/bmi.js`): each value must be present,
a finite number (`Number.isFinite`) and strictly greater than 0. Empty values, text, negative numbers,
zero and `Infinity` are rejected with HTTP status **400** and an error message.

![Step 4 - server-side validation](screenshots/07-server-validation.png)

## Step 5: Return the BMI result

Formula: **BMI = weight (kg) / height² (m)**

```js
function calculateBMI(weightKg, heightM) {
    return weightKg / (heightM * heightM);
}
```

Categories (`getBMICategory`):

| Category      | BMI          | Color  |
|---------------|--------------|--------|
| Underweight   | < 18.5       | Blue   |
| Normal weight | 18.5 – 24.9  | Green  |
| Overweight    | 25 – 29.9    | Yellow |
| Obese         | ≥ 30         | Red    |

In code the boundaries are `< 18.5`, `< 25`, `< 30`, so values like 24.95 or 29.95 also get a category
(there is no gap between 24.9 and 25). The BMI is rounded to one decimal place and shown on the page
together with the category.

**Underweight** (50 kg, 1.80 m → 15.4)

![Underweight](screenshots/02-underweight.png)

**Normal weight** (70 kg, 1.75 m → 22.9)

![Normal](screenshots/03-normal.png)

**Overweight** (85 kg, 1.75 m → 27.8)

![Overweight](screenshots/04-overweight.png)

**Obese** (110 kg, 1.75 m → 35.9)

![Obese](screenshots/05-obese.png)

## Step 6: Enhanced user interface

- Clean card layout with styled inputs, focus effect and a hover effect on the button (`public/css/style.css`).
- Color-coded result block: blue for Underweight, green for Normal, yellow for Overweight, red for Obese.
- A legend table with all categories.
- Responsive design: `meta viewport` and a media query for small screens.
- **Client-side validation** (`public/js/validate.js`): before sending the form, the script checks that both
  values are positive numbers. If not, the form is not sent and an error message is shown.
  The server still validates the data, because client-side checks can be bypassed.
- User input is escaped before being put back into the HTML (protection against XSS).

**Client-side validation message**

![Client-side validation](screenshots/06-client-validation.png)

**Mobile view**

![Mobile view](screenshots/08-mobile.png)

---

## Summary

I started by creating the project with `npm init -y` and installing Express. Then I built the server in
`app.js` with the form-parsing middleware and static files. I split the code into modules: routes
(`routes/bmi.js`), business logic (`utils/bmi.js`) and the HTML template (`views/page.js`), so every file
has one responsibility. After that I added the `GET /` and `POST /calculate-bmi` routes, the BMI formula,
the categories and the server-side validation. Finally I styled the page with CSS, added color-coded
results and client-side validation, and tested the app with valid values for each category and with
invalid values (empty, negative, zero, text).

What I learned: how Express routing works, how middleware parses `req.body`, why validation must be done
on the server, and how to return different HTTP status codes (200 / 400 / 404).
