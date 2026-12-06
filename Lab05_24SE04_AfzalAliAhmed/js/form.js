const form = document.getElementById("infoForm");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const dob = document.getElementById("dob");
const messageBox = document.getElementById("messageBox");
const dialogText = document.getElementById("dialogText");

// Today's date as YYYY-MM-DD (local time)
function getToday() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + month + "-" + day;
}

// Rule (c): default = today, min = 1 Oct 1950, max = today
const today = getToday();
dob.value = today;
dob.min = "1950-10-01";
dob.max = today;

// Show an error under a field
function setError(id, text) {
  document.getElementById(id).textContent = text;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  let valid = true;

  setError("firstNameError", "");
  setError("lastNameError", "");
  setError("dobError", "");

  // Rule (a): mandatory fields
  if (firstName.value.trim() === "") {
    setError("firstNameError", "First name is required.");
    valid = false;
  }
  if (lastName.value.trim() === "") {
    setError("lastNameError", "Last name is required.");
    valid = false;
  }

  // Rule (c): date range check
  if (dob.value === "" || dob.value < "1950-10-01" || dob.value > today) {
    setError("dobError", "Select a date between 01 Oct 1950 and today.");
    valid = false;
  }

  // Rule (d): show information message if form is valid
  if (valid) {
    dialogText.textContent = "Welcome " + firstName.value.trim() + " " + lastName.value.trim();
    messageBox.hidden = false;
  }
});

// Close the message box
document.getElementById("okBtn").addEventListener("click", function () {
  messageBox.hidden = true;
});

// Q2 works on its own. If the user came from the login page, show name + Logout,
// otherwise show a "Go to Login" link.
const loggedUser = sessionStorage.getItem("user");
if (loggedUser) {
  document.getElementById("userName").textContent = loggedUser;
  document.getElementById("loggedInNav").hidden = false;
  document.getElementById("guestNav").hidden = true;
}

// Logout: clear the session and go back to the login page
document.getElementById("logoutBtn").addEventListener("click", function () {
  sessionStorage.removeItem("user");
  window.location.href = "index.html";
});

// Reset: bring the form back to its default values
document.getElementById("resetBtn").addEventListener("click", function () {
  // wait for the browser's own reset, then set the date again
  setTimeout(function () {
    dob.value = today;
    setError("firstNameError", "");
    setError("lastNameError", "");
    setError("dobError", "");
  }, 0);
});
