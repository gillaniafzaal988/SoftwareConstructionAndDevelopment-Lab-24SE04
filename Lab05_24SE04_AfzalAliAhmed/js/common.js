// Shared helpers used on login and register pages

// Show / Hide password button
document.querySelectorAll(".toggle-pw").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const input = document.getElementById(btn.dataset.target);
    const hidden = input.type === "password";
    input.type = hidden ? "text" : "password";
    btn.textContent = hidden ? "Hide" : "Show";
  });
});

// CNIC format: 5 digits - 7 digits - 1 digit
function isValidCnic(cnic) {
  return /^\d{5}-\d{7}-\d$/.test(cnic);
}

// Registered users are kept in the browser (localStorage)
function getUsers() {
  try {
    return JSON.parse(localStorage.getItem("users")) || [];
  } catch (e) {
    return [];
  }
}
