const form = document.getElementById("forgotForm");
const cnicInput = document.getElementById("cnic");
const cnicError = document.getElementById("cnicError");
const message = document.getElementById("forgotMessage");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const cnic = cnicInput.value.trim();
  cnicError.textContent = "";
  message.textContent = "";
  message.className = "message";

  if (cnic === "") {
    cnicError.textContent = "CNIC is required.";
    return;
  }
  if (!/^\d{5}-\d{7}-\d$/.test(cnic)) {
    cnicError.textContent = "Use format 12345-1234567-1.";
    return;
  }

  // There is no real server in this lab, so we only show a message
  message.textContent = "If this CNIC is registered, a reset link has been sent.";
  message.classList.add("ok");
});
