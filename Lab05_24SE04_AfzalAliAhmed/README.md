# Lab 5 – Login & Registration Form

## 🔗 [Click here to open the live website](https://gillaniafzaal988.github.io/SoftwareConstructionAndDevelopment-Lab-24SE04/Lab05_24SE04_AfzalAliAhmed/)

**Demo login:** CNIC `12345-1234567-1` | Password `admin123`

- **Q1 – Login page:** `index.html`
- **Q2 – Form page:** `form.html`
  
# Lab 5 – Software Construction & Development

**Department of Software Engineering, UAJK Muzaffarabad**
Built with HTML, CSS and JavaScript (no libraries).

## How to run
1. Download / clone the repository.
2. Open `index.html` in any browser (double-click).

## Q1 – Login Page (`index.html`)
- Fields: CNIC and Password (with Show/Hide password button)
- Hardcoded login: **CNIC** `12345-1234567-1` | **Password** `admin123`
- Extra options: Remember me, Forgot password, Register link
- Q1 is a separate task and works on its own. After a successful login it also opens `form.html` as a convenience.

### Extra pages
- `register.html` – create a new account (validation + saved in browser localStorage, works for login too)
- `forgot.html` – enter CNIC to get a (simulated) reset message

## Q2 – Form (`form.html`)
Q2 is a separate task: it can be opened directly, **without logging in**.
- First Name, Last Name (mandatory *)
- Gender radio buttons (Male checked by default)
- Date of Birth (default today, min 01-Oct-1950, max today)
- Hobbies checkboxes (5 options)
- Submit shows an information message box: `Welcome Firstname Lastname`
- Reset button restores default values
- Top bar shows **Logout** if you came from the login page, otherwise a **Go to Login** link

## Files
| File | Purpose |
|------|---------|
| index.html | Q1 login page |
| register.html | Create account page |
| forgot.html | Forgot password page |
| form.html | Q2 form page |
| css/style.css | Styling for all pages |
| js/common.js | Shared code (show/hide password, CNIC check) |
| js/login.js | Login validation |
| js/register.js | Registration validation |
| js/forgot.js | Forgot password validation |
| js/form.js | Q2 validation + message box |
