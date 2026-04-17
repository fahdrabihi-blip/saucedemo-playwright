# 🎭 SauceDemo Playwright Test Suite

![Playwright](https://img.shields.io/badge/Playwright-1.44+-45ba4b?logo=playwright&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20+-339933?logo=node.js&logoColor=white)
![CI](https://github.com/<YOUR_USERNAME>/saucedemo-playwright/actions/workflows/playwright.yml/badge.svg)
![License](https://img.shields.io/badge/license-MIT-blue)

End-to-end test automation project for [SauceDemo](https://www.saucedemo.com/) built with **Playwright** and **JavaScript**, following the **Page Object Model (POM)** design pattern.

---

## 📁 Project Structure

```
saucedemo-playwright/
├── .github/
│   └── workflows/
│       └── playwright.yml       # CI/CD GitHub Actions
├── pages/
│   ├── LoginPage.js             # POM - Login
│   ├── InventoryPage.js         # POM - Product listing
│   ├── CartPage.js              # POM - Cart
│   └── CheckoutPage.js          # POM - Checkout (steps 1, 2, complete)
├── tests/
│   ├── login.spec.js            # Authentication tests
│   ├── inventory.spec.js        # Product listing & sorting tests
│   └── checkout.spec.js         # Full E2E purchase flow
├── utils/
│   └── credentials.js           # Test user constants
├── playwright.config.js         # Playwright configuration
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/<YOUR_USERNAME>/saucedemo-playwright.git
cd saucedemo-playwright

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

---

## ▶️ Running Tests

```bash
# Run all tests (headless)
npm test

# Run in headed mode (watch the browser)
npm run test:headed

# Run with Playwright UI mode (interactive)
npm run test:ui

# Run on a specific browser
npm run test:chrome
npm run test:firefox

# Debug a test step by step
npm run test:debug

# Open the HTML report after a run
npm run test:report
```

---

## 🧪 Test Coverage

| Test File | Scenarios |
|---|---|
| `login.spec.js` | ✅ Valid login · ❌ Invalid credentials · 🔒 Locked user · ⚠️ Empty fields · 🚪 Logout |
| `inventory.spec.js` | 🛍 Product count · ➕ Add to cart · ➖ Remove · 🔤 Sort A-Z / Z-A · 💰 Sort price · 🔍 Product detail |
| `checkout.spec.js` | 🛒 Full E2E purchase · ⚠️ Missing form fields · ❌ Cancel · 🗑 Remove from cart · 🔙 Continue shopping |

---

## 🏗 Architecture - Page Object Model

Each page of the application has a dedicated class encapsulating its locators and interactions:

```
LoginPage      → /
InventoryPage  → /inventory.html
CartPage       → /cart.html
CheckoutPage   → /checkout-step-one.html, /checkout-step-two.html, /checkout-complete.html
```

---

## ⚙️ CI/CD - GitHub Actions

Tests run automatically on:
- Every **push** to `main` or `develop`
- Every **pull request** targeting `main`
- Every day at **8:00 AM UTC** (scheduled)
- Manually via **workflow_dispatch**

The pipeline runs tests in parallel on **Chromium** and **Firefox**.
HTML reports and screenshots on failure are uploaded as artifacts.

---

## 🔑 Test Users

SauceDemo provides several built-in test users (all with password `secret_sauce`):

| User | Description |
|---|---|
| `standard_user` | Normal user, all features work |
| `locked_out_user` | Access denied on login |
| `problem_user` | Buggy UI behavior |
| `performance_glitch_user` | Slow response times |

---

## 📊 Reports

After a test run, open the HTML report with:

```bash
npm run test:report
```

Reports include screenshots and video recordings on failure, plus execution traces for debugging.

---

## 👤 Author

**[Your Name]** - QA Automation Engineer  
[LinkedIn](https://linkedin.com/in/yourprofile) · [GitHub](https://github.com/yourusername)
