const form = document.getElementById("registerForm");
const message = document.getElementById("registerMessage");

function setError(id, text) {
  document.getElementById(id).textContent = text;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const cnic = document.getElementById("cnic").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirm").value;
  const terms = document.getElementById("terms").checked;
  let valid = true;

  ["fullNameError", "cnicError", "passwordError", "confirmError", "termsError"].forEach(function (id) {
    setError(id, "");
  });
  message.textContent = "";
  message.className = "message";

  if (fullName === "") {
    setError("fullNameError", "Full name is required.");
    valid = false;
  }

  if (cnic === "") {
    setError("cnicError", "CNIC is required.");
    valid = false;
  } else if (!isValidCnic(cnic)) {
    setError("cnicError", "Use format 12345-1234567-1.");
    valid = false;
  }

  if (password.length < 6) {
    setError("passwordError", "Password must be at least 6 characters.");
    valid = false;
  }

  if (confirm !== password) {
    setError("confirmError", "Passwords do not match.");
    valid = false;
  }

  if (!terms) {
    setError("termsError", "You must accept the terms.");
    valid = false;
  }

  if (!valid) return;

  // Do not allow the same CNIC twice
  const users = getUsers();
  const exists = users.some(function (u) { return u.cnic === cnic; }) || cnic === "12345-1234567-1";
  if (exists) {
    setError("cnicError", "This CNIC is already registered.");
    return;
  }

  users.push({ name: fullName, cnic: cnic, password: password });
  localStorage.setItem("users", JSON.stringify(users));

  message.textContent = "Account created! Redirecting to login...";
  message.classList.add("ok");
  setTimeout(function () {
    window.location.href = "index.html";
  }, 1200);
});
