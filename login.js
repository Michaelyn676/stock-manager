const form = document.getElementById("login-form");
const loginButton = document.getElementById("login-button");
const registerButton = document.getElementById("register-button");
const message = document.getElementById("message");

// Used for both logging in and creating an account
async function authenticate(isNew) {
  if (!form.reportValidity()) return; // email and password must be filled in
  loginButton.disabled = registerButton.disabled = true;
  message.textContent = "Please wait...";

  const details = {
    email: document.getElementById("email").value.trim(),
    password: document.getElementById("password").value
  };
  const { data, error } = isNew
    ? await db.auth.signUp(details)
    : await db.auth.signInWithPassword(details);

  loginButton.disabled = registerButton.disabled = false;
  if (error) {
    message.textContent = (isNew ? "Registration failed: " : "Login failed: ") + error.message;
  } else if (data.session) {
    location.href = "dashboard.html";
  } else {
    message.textContent = "Check your email to confirm your account.";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  authenticate(false);
});
registerButton.addEventListener("click", () => authenticate(true));
