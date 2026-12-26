const $ = (id) => document.getElementById(id);

// Add money in whole pesewas to avoid decimal rounding errors
const total = (rows, getValue) =>
  rows.reduce((sum, row) => sum + Math.round(getValue(row) * 100), 0);
const money = (pesewas) => (pesewas / 100).toFixed(2);

async function start() {
  const { data } = await db.auth.getSession();
  if (!data.session) {
    location.href = "index.html";
    return;
  }

  const [sales, expenses, products] = await Promise.all([
    db.from("sales").select("quantity, unit_cost, unit_price"),
    db.from("expenses").select("amount"),
    db.from("products").select("name, stock, reorder_level").order("name")
  ]);
  const failed = sales.error || expenses.error || products.error;
  if (failed) return ($("message").textContent = "Could not load: " + failed.message);

  const revenue = total(sales.data, (s) => s.quantity * s.unit_price);
  const cost = total(sales.data, (s) => s.quantity * s.unit_cost);
  const spent = total(expenses.data, (e) => e.amount);
  const result = revenue - cost - spent;

  $("revenue").textContent = money(revenue);
  $("cost").textContent = money(cost);
  $("expenses").textContent = money(spent);
  $("result").textContent = money(Math.abs(result));
  $("result-label").textContent = result < 0 ? "Loss" : "Profit";

  const low = products.data.filter((p) => p.stock <= p.reorder_level);
  const lines = low.length
    ? low.map((p) => p.name + ": " + p.stock + " left")
    : ["No items are low."];
  for (const line of lines) {
    const item = document.createElement("li");
    item.textContent = line;
    $("low").append(item);
  }
}

$("logout").addEventListener("click", async () => {
  await db.auth.signOut();
  location.href = "index.html";
});

start();
