// Hardcoded credentials (as required by the lab task)
const CORRECT_CNIC = "12345-1234567-1";
const CORRECT_PASSWORD = "admin123";

const form = document.getElementById("loginForm");
const cnicInput = document.getElementById("cnic");
const passwordInput = document.getElementById("password");
const remember = document.getElementById("remember");
const cnicError = document.getElementById("cnicError");
const passwordError = document.getElementById("passwordError");
const message = document.getElementById("loginMessage");

// "Remember me": fill CNIC if it was saved earlier
const savedCnic = localStorage.getItem("rememberedCnic");
if (savedCnic) {
  cnicInput.value = savedCnic;
  remember.checked = true;
}

// Check hardcoded account first, then accounts created on the register page.
// Returns the user's name if login is correct, otherwise null.
function checkLogin(cnic, password) {
  if (cnic === CORRECT_CNIC && password === CORRECT_PASSWORD) return "Admin";
  const user = getUsers().find(function (u) {
    return u.cnic === cnic && u.password === password;
  });
  return user ? user.name : null;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const cnic = cnicInput.value.trim();
  const password = passwordInput.value;
  let valid = true;

  cnicError.textContent = "";
  passwordError.textContent = "";
  message.textContent = "";
  message.className = "message";

  if (cnic === "") {
    cnicError.textContent = "CNIC is required.";
    valid = false;
  } else if (!isValidCnic(cnic)) {
    cnicError.textContent = "Use format 12345-1234567-1.";
    valid = false;
  }

  if (password === "") {
    passwordError.textContent = "Password is required.";
    valid = false;
  }

  if (!valid) return;

  const userName = checkLogin(cnic, password);
  if (userName) {
    // Save the logged-in user for this browser session only
    sessionStorage.setItem("user", userName);
    if (remember.checked) {
      localStorage.setItem("rememberedCnic", cnic);
    } else {
      localStorage.removeItem("rememberedCnic");
    }
    message.textContent = "Login successful! Redirecting...";
    message.classList.add("ok");
    setTimeout(function () {
      window.location.href = "form.html";
    }, 800);
  } else {
    message.textContent = "Invalid CNIC or password.";
    message.classList.add("bad");
  }
});
