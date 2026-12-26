const $ = (id) => document.getElementById(id);

async function start() {
  const { data } = await db.auth.getSession();
  if (!data.session) {
    location.href = "index.html";
    return;
  }
  loadExpenses();
}

async function loadExpenses() {
  const { data, error } = await db.from("expenses").select("*")
    .order("spent_on", { ascending: false }).limit(10);
  if (error) return ($("message").textContent = "Could not load expenses: " + error.message);
  $("rows").replaceChildren();
  for (const e of data) {
    const row = $("rows").insertRow();
    for (const value of [e.spent_on, e.description, Number(e.amount).toFixed(2)]) {
      row.insertCell().textContent = value;
    }
  }
}

$("expense-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const description = $("description").value.trim();
  if (!description) return ($("message").textContent = "Description cannot be blank.");
  $("save").disabled = true;
  const { error } = await db.from("expenses").insert({
    description,
    amount: Number($("amount").value),
    spent_on: $("spent_on").value
  });
  $("save").disabled = false;
  if (error) return ($("message").textContent = "Could not save: " + error.message);
  $("expense-form").reset();
  $("message").textContent = "Expense saved.";
  loadExpenses();
});

start();
