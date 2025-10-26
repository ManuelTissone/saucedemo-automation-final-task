# SauceDemo Automation - Final Task

Automated tests for SauceDemo login page as part of my QA Automation course final project.

## What This Project Does

This project tests the login functionality of https://www.saucedemo.com/. It checks if users can log in correctly, and also tests what happens when they try to log in with empty fields or missing password.

## Test Cases

### UC-1: Empty Credentials Test
Tests what happens when you fill the login form, then clear everything and try to login.
- Should show error: "Username is required"

### UC-2: Missing Password Test
Tests what happens when you only fill the username and try to login without password.
- Should show error: "Password is required"

### UC-3: Valid Login Test
Tests login with different valid users from the SauceDemo site.
- Users tested: locked_out_user, visual_user, problem_user, performance_glitch_user, error_user
- All use password: secret_sauce
- Should reach the dashboard showing "Swag Labs" title

## What You Need

- Node.js installed
- Edge and Firefox browsers
- That's it

## How to Install
```bash
npm install
```

## How to Run
```bash
npm test
```

The tests will run on both Edge and Firefox at the same time.

## Project Structure
```
test/
├── pages/           # Page Object Models
│   ├── login.page.js
│   └── dashboard.page.js
└── specs/           # Test files
    └── login.spec.js
```

## What I Used

- WebDriverIO - test framework
- Mocha - test runner
- Page Object Model - design pattern
- XPath - for finding elements
- BDD approach - Given-When-Then comments

## Notes

- All locators use XPath as required
- Tests include logging with beforeEach/afterEach hooks
- UC-3 uses data provider pattern to test multiple users
- clearValue() didn't work on SauceDemo, so I used keyboard simulation instead

---

Made as part of EPAM QA Automation course final assignment.