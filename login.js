const form = document.getElementById("login-form");
const button = document.getElementById("login-button");
const message = document.getElementById("message");

form.addEventListener("submit", async (event) => {
  event.preventDefault(); // stop the page from reloading
  button.disabled = true;
  message.textContent = "Logging in...";

  const { error } = await db.auth.signInWithPassword({
    email: document.getElementById("email").value.trim(),
    password: document.getElementById("password").value
  });

  button.disabled = false;
  message.textContent = error
    ? "Login failed: " + error.message
    : "Login successful!";
    if (!error) location.href = "dashboard.html";
});
