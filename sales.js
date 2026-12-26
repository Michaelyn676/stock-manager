const $ = (id) => document.getElementById(id);

async function start() {
  const { data } = await db.auth.getSession();
  if (!data.session) {
    location.href = "index.html";
    return;
  }
  loadProducts();
  loadSales();
}

// Fill the drop-down with products and their stock
async function loadProducts() {
  const { data, error } = await db.from("products").select("id, name, stock").order("name");
  if (error) return ($("message").textContent = "Could not load products: " + error.message);
  $("product").replaceChildren(new Option("Select a product", ""));
  for (const p of data) {
    $("product").add(new Option(p.name + " (" + p.stock + " in stock)", p.id));
  }
}

async function loadSales() {
  const { data, error } = await db.from("sales")
    .select("quantity, unit_price, sold_at, products(name)")
    .order("sold_at", { ascending: false })
    .limit(10);
  if (error) return ($("message").textContent = "Could not load sales: " + error.message);
  $("rows").replaceChildren();
  for (const sale of data) {
    const row = $("rows").insertRow();
    const cells = [
      new Date(sale.sold_at).toLocaleDateString(),
      sale.products.name,
      sale.quantity,
      (sale.quantity * sale.unit_price).toFixed(2)
    ];
    for (const value of cells) row.insertCell().textContent = value;
  }
}

$("sale-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  $("save").disabled = true; // prevents recording the same sale twice
  // The database checks stock, reduces it and saves the prices
  const { error } = await db.from("sales").insert({
    product_id: Number($("product").value),
    quantity: Number($("quantity").value)
  });
  $("save").disabled = false;
  if (error) return ($("message").textContent = error.message);
  $("sale-form").reset();
  $("message").textContent = "Sale recorded.";
  loadProducts();
  loadSales();
});

start();
