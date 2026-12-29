// Used by both login.html and register.html
const $ = (id) => document.getElementById(id);
const nameInput = $("full-name"); // only the Register page has this

$("toggle").addEventListener("click", () => {
  const show = $("password").type === "password";
  $("password").type = show ? "text" : "password";
  $("toggle").setAttribute("aria-pressed", show);
});

$("auth-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = $("email").value.trim();
  const password = $("password").value;
  if (nameInput && !nameInput.value.trim()) {
    return ($("message").textContent = "Please enter your name.");
  }
  $("submit").disabled = true;
  $("message").textContent = "Please wait...";

  const { data, error } = nameInput
    ? await db.auth.signUp({
        email,
        password,
        options: { data: { full_name: nameInput.value.trim() } }
      })
    : await db.auth.signInWithPassword({ email, password });

  $("submit").disabled = false;
  if (error) {
    $("message").textContent = error.message;
  } else if (data.session) {
    location.href = "dashboard.html";
  } else {
    $("message").textContent = "Check your email to confirm your account.";
  }
});
