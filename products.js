const fields = ["sku", "name", "category", "cost_price", "selling_price", "stock", "reorder_level"];
const textFields = ["sku", "name", "category"];
const $ = (id) => document.getElementById(id);
let products = [];
let editingId = null; // null means we are adding a new product

// Only logged-in users may stay on this page
async function start() {
  const { data } = await db.auth.getSession();
  if (!data.session) {
    location.href = "index.html";
    return;
  }
  loadProducts();
}

async function loadProducts() {
  const { data, error } = await db.from("products").select("*").order("name");
  if (error) return showMessage("Could not load products: " + error.message);
  products = data;
  showProducts();
}

function filtered() {
  const term = $("search").value.trim().toLowerCase();
  return products.filter((p) =>
    (p.sku + " " + p.name + " " + p.category).toLowerCase().includes(term));
}

function showProducts() {
  $("rows").replaceChildren();
  for (const p of filtered()) {
    const row = $("rows").insertRow();
    // textContent shows user input as plain text, never as HTML
    for (const key of ["sku", "name", "category", "cost_price", "selling_price", "stock"]) {
      row.insertCell().textContent = p[key];
    }
    if (p.stock <= p.reorder_level) {
      row.cells[5].className = "low";
      row.cells[5].textContent += " (low)";
    }
    const actions = row.insertCell();
    actions.append(makeButton("Edit", () => editProduct(p)),
                   makeButton("Delete", () => deleteProduct(p)));
  }
}

function makeButton(label, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

function showMessage(text) {
  $("message").textContent = text;
}

function resetForm() {
  editingId = null;
  $("product-form").reset();
  $("form-title").textContent = "Add product";
}

function editProduct(p) {
  editingId = p.id;
  for (const key of fields) $(key).value = p[key];
  $("form-title").textContent = "Edit product";
  $("sku").focus();
}

$("product-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const product = {};
  for (const key of fields) {
    const value = $(key).value.trim();
    product[key] = textFields.includes(key) ? value : Number(value);
  }
  product.sku = product.sku.toUpperCase();
  if (textFields.some((key) => product[key] === "")) {
    return showMessage("SKU, name and category cannot be blank.");
  }

  const { error } = editingId
    ? await db.from("products").update(product).eq("id", editingId)
    : await db.from("products").insert(product);

  if (error) {
    return showMessage(error.code === "23505"
      ? "That SKU already exists."
      : "Could not save: " + error.message);
  }
  resetForm();
  showMessage("Product saved.");
  loadProducts();
});

async function deleteProduct(p) {
  if (!confirm("Delete " + p.name + "?")) return;
  const { error } = await db.from("products").delete().eq("id", p.id);
  if (error) {
    return showMessage(error.code === "23503"
      ? "This product has sales, so it cannot be deleted."
      : "Could not delete: " + error.message);
  }
  if (editingId === p.id) resetForm();
  showMessage("Product deleted.");
  loadProducts();
}

function exportCsv() {
  const clean = (value) => {
    let text = String(value);
    if (/^[=+\-@]/.test(text)) text = "'" + text; // stops spreadsheet formulas
    return '"' + text.replaceAll('"', '""') + '"';
  };
  const lines = [fields.join(",")];
  for (const p of filtered()) lines.push(fields.map((key) => clean(p[key])).join(","));
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/csv" }));
  link.download = "products.csv";
  link.click();
  URL.revokeObjectURL(link.href);
}

$("search").addEventListener("input", showProducts);
$("export").addEventListener("click", exportCsv);
$("cancel").addEventListener("click", () => { resetForm(); showMessage(""); });
$("logout").addEventListener("click", async () => {
  await db.auth.signOut();
  location.href = "index.html";
});

start();
