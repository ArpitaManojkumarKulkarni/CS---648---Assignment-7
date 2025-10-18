/* eslint-env browser */

// inventory: [sku (number), product (string), quantity (number), cost (number)]
const inventory = [
  [4824, "Shirt", 10, 15.99],
  [6343, "Jeans", 22, 39.99],
  [3223, "Socks", 36, 9.99],
  [2233, "Hat", 12, 14.99],
  [9382, "Jacket", 5, 49.99]
];

function showTitle() {
  console.clear();
  console.log("=== Product Inventory System ===");
  console.log("Commands: view | update | exit");
}

function viewProducts() {
  const list = inventory.slice().sort((a, b) => a[0] - b[0]); 
  list.forEach(([sku, name, qty, cost]) => {
    console.log(`${sku} ${name} (${qty}) $${cost.toFixed(2)}`);
  });
}

function updateProduct() {
  const skuInput = prompt("Enter a SKU to update (e.g., 4824):");
  if (skuInput === null) return; // cancel
  const sku = Number(skuInput);
  if (!Number.isInteger(sku)) {
    alert("Invalid SKU.");
    return;
  }
  const product = inventory.find(item => item[0] === sku);
  if (!product) {
    alert(`SKU ${sku} not found.`);
    return;
  }
  const qtyInput = prompt(`Enter new quantity for ${product[1]} (current ${product[2]}):`);
  if (qtyInput === null) return; // cancel
  const qty = Number(qtyInput);
  if (!Number.isInteger(qty) || qty < 0) {
    alert("Invalid quantity.");
    return;
  }
  product[2] = qty;
  alert(`Updated ${product[1]} (SKU ${sku}) to quantity ${qty}.`);
}

function startMenu() {
  showTitle();
  let running = true;
  while (running) {
    const cmdRaw = prompt("Enter command: view | update | exit");
    if (cmdRaw === null) break; // cancel ends program
    const cmd = cmdRaw.trim().toLowerCase();
    switch (cmd) {
      case "view":
        showTitle();
        viewProducts();
        
        const text = inventory
          .slice()
          .sort((a, b) => a[0] - b[0])
          .map(([sku, name, qty, cost]) => `${sku} ${name} (${qty}) $${cost.toFixed(2)}`)
          .join("\n");
        alert(text);
        break;
      case "update":
        updateProduct();
        break;
      case "exit":
        running = false;
        alert("Exiting application.");
        break;
      default:
        alert("Unknown command. Try: view | update | exit");
    }
  }
}

document.getElementById("start").addEventListener("click", startMenu);
