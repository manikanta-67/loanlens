# LoanLens

### Smart Loan EMI Calculator & Prepayment Savings Analyzer

**LoanLens** is a lightweight, privacy-friendly loan calculator that helps users understand their loan commitments, estimate monthly EMI payments, analyze total interest costs, and explore how additional prepayments can reduce interest expenses and loan repayment periods.

Designed with simplicity, transparency, and accessibility in mind, LoanLens provides useful financial calculations directly in the browser without requiring external APIs, databases, or complicated installation procedures.

---

## Overview

Understanding the actual cost of a loan is important before making financial commitments.

LoanLens makes loan calculations easier by presenting essential financial information in a clear and understandable format. Users can enter their loan details, calculate their monthly installments, examine the total repayment amount, and explore potential savings through additional prepayments.

Whether someone is evaluating a personal loan, home loan, education loan, or another standard installment-based loan, LoanLens provides a straightforward way to explore repayment scenarios.

## Key Features

- **EMI Calculator:** Calculate estimated monthly loan installments using standard EMI calculations.
- **Total Interest Analysis:** Understand how much interest is payable throughout the loan.
- **Total Repayment Breakdown:** View the combined principal and interest repayment amount.
- **Prepayment Analysis:** Explore how additional payments can affect the outstanding loan balance.
- **Interest Savings:** Estimate potential interest savings from additional prepayments.
- **Repayment Period Analysis:** Understand how prepayments may reduce the loan repayment duration.
- **Instant Calculations:** Perform calculations directly in the browser.
- **Privacy-Friendly:** No external API calls or account registration required.
- **Lightweight Architecture:** Simple HTML, CSS, and JavaScript implementation.
- **Easy Deployment:** Host the project using GitHub Pages.
- **Automated Testing:** Includes unit tests for core calculation logic.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive interface |
| JavaScript | Application functionality |
| Node.js | Running automated tests |
| npm | Test command execution |
| GitHub Pages | Free static hosting |

## Project Architecture

LoanLens follows a simple separation-of-concerns architecture.

```text
loanlens/
│
├── index.html       # Main application interface
├── style.css        # Application styling
├── core.js          # Pure loan calculation logic
├── app.js           # User interface interactions
├── core.test.js     # Unit tests for calculation logic
├── package.json     # Test scripts and project metadata
├── LICENSE          # MIT License
└── README.md        # Project documentation
```

### Core Components

**1. index.html**

Contains the main application structure and user-facing interface.

**2. style.css**

Controls the visual presentation, layout, typography, and responsive styling.

**3. core.js**

Contains the core financial calculation functions.

This module is designed to work independently in both browser and Node.js environments.

**4. app.js**

Handles user interactions, input processing, calculation triggers, and displaying results.

**5. core.test.js**

Contains automated unit tests to verify the correctness of the core calculation logic.

## How EMI Calculation Works

LoanLens uses the standard fixed-rate monthly EMI formula:

\[
EMI = \frac{P \times r \times (1+r)^n}{(1+r)^n-1}
\]

Where:

- \(P\) = Principal loan amount
- \(r\) = Monthly interest rate
- \(n\) = Total number of monthly installments

The estimated total interest is calculated as:

\[
Total\ Interest = (EMI \times n) - P
\]

And the total repayment amount is:

\[
Total\ Repayment = EMI \times n
\]

Actual lender calculations may differ because of fees, rate changes, payment dates, and loan-specific conditions.

## Getting Started

LoanLens does not require a complex installation process.

### Requirements

- A modern web browser.
- Node.js 20 or newer (only if running automated tests).
- Git (optional).

### Run Locally

1. Download or clone the repository.
2. Open the project folder.
3. Locate `index.html`.
4. Open `index.html` in your browser.

No build process, API configuration, database setup, or backend server is required.

### Clone the Repository

```bash
git clone https://github.com/manikanta-67/loanlens.git
```

```bash
cd loanlens
```

Open `index.html` in your browser.

## Running Tests

LoanLens includes automated tests for its core calculation logic.

Make sure Node.js 20 or newer is installed.

Run:

```bash
npm test
```

The test suite helps verify the mathematical behavior of the core calculation functions independently of the user interface.

## Deployment with GitHub Pages

LoanLens can be hosted free of charge using GitHub Pages.

### Deployment Instructions

1. Open the repository on GitHub.
2. Navigate to **Settings**.
3. Select **Pages**.
4. Under Build and deployment, select **Deploy from a branch**.
5. Choose the `main` branch.
6. Select the `/ (root)` folder.
7. Save the configuration.

GitHub Pages will publish the static application.

No backend hosting or server configuration is required.

## Privacy & Security

LoanLens is designed to operate without a backend.

- No API keys are required.
- No database is required.
- No account registration is necessary.
- No external financial API is required.
- Loan calculations are performed locally in the browser.

Users should avoid entering sensitive personal or banking information into any public or shared device.

## Design Philosophy

LoanLens is built around three principles:

**Simplicity**

Make loan calculations understandable without overwhelming users with unnecessary complexity.

**Transparency**

Present principal, interest, repayment, and potential prepayment savings as clearly as possible.

**Accessibility**

Keep the application lightweight, easy to access, and simple to deploy.

## Future Improvements

Potential future enhancements include:

- Interactive loan amortization schedules.
- Visual principal-versus-interest breakdowns.
- Multiple prepayment scenarios.
- Comparison between different loan offers.
- Downloadable repayment summaries.
- Improved accessibility.
- Additional loan repayment analysis tools.

These are potential improvements and are not necessarily implemented in the current version.

## Contributing

Contributions, bug reports, feature suggestions, and documentation improvements are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Run the available tests.
5. Submit a pull request with a clear explanation.

Please keep contributions focused, maintain the lightweight architecture, and avoid introducing unnecessary external dependencies.

## License

LoanLens is distributed under the **MIT License**.

You are free to use, modify, distribute, and build upon this project in accordance with the terms of the license.

See the `LICENSE` file for complete details.

---

## Project Information

**Project:** LoanLens  
**Category:** Financial Calculator / Web Application  
**Architecture:** Client-side application  
**Frontend:** HTML5, CSS3, JavaScript  
**Testing:** Node.js  
**Database:** Not required  
**External APIs:** Not required  
**Build Process:** Not required  
**Hosting:** GitHub Pages  
**License:** MIT

---

### Built with a focus on simplicity, transparency, and useful financial calculations.

**Developed and maintained by HEILOS.TECH**

GitHub: https://github.com/manikanta-67

*HEILOS.TECH — Engineering Tomorrow.*
