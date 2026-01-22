/* Bai tap Product - JS */

function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

const products = [
  new Product("P01", "Laptop Pro 16", 42000000, 5, "Computers", true),
  new Product("P02", "Laptop Air 13", 28000000, 0, "Computers", true),
  new Product("P03", "Wireless Mouse", 450000, 50, "Accessories", true),
  new Product("P04", "Mechanical Keyboard", 1600000, 12, "Accessories", true),
  new Product("P05", "USB-C Hub", 750000, 0, "Accessories", false),
  new Product("P06", "27-inch Monitor", 6800000, 8, "Displays", true),
];

const lines = [];
const log = (label, value) => {
  lines.push(label + ": " + JSON.stringify(value, null, 2));
  console.log(label, value);
};

// Cau 3: Tao mang moi chi chua name, price
const nameAndPrice = products.map((p) => ({ name: p.name, price: p.price }));
log("Cau 3 - name, price", nameAndPrice);

// Cau 4: Loc san pham con hang (quantity > 0)
const inStock = products.filter((p) => p.quantity > 0);
log("Cau 4 - con hang", inStock);

// Cau 5: Kiem tra co it nhat mot san pham gia > 30.000.000
const hasExpensive = products.some((p) => p.price > 30000000);
log("Cau 5 - gia > 30000000", hasExpensive);

// Cau 6: Kiem tra tat ca san pham Accessories co dang ban
const accessories = products.filter((p) => p.category === "Accessories");
const allAccessoriesAvailable = accessories.every((p) => p.isAvailable === true);
log("Cau 6 - Accessories dang ban", allAccessoriesAvailable);

// Cau 7: Tong gia tri kho hang (price * quantity)
const totalInventoryValue = products.reduce(
  (sum, p) => sum + p.price * p.quantity,
  0
);
log("Cau 7 - tong gia tri kho", totalInventoryValue);

// Cau 8: for...of duyet va in: Ten - Danh muc - Trang thai
lines.push("Cau 8 - for...of:");
console.log("Cau 8 - for...of:");
for (const p of products) {
  const status = p.isAvailable ? "Dang ban" : "Ngung ban";
  const line = `${p.name} - ${p.category} - ${status}`;
  lines.push(line);
  console.log(line);
}

// Cau 9: for...in in ra ten thuoc tinh va gia tri
lines.push("Cau 9 - for...in (thuoc tinh va gia tri):");
console.log("Cau 9 - for...in (thuoc tinh va gia tri):");
for (const p of products) {
  lines.push(`San pham ${p.id}:`);
  console.log(`San pham ${p.id}:`);
  for (const key in p) {
    if (Object.prototype.hasOwnProperty.call(p, key)) {
      lines.push(`${key}: ${p[key]}`);
      console.log(`${key}: ${p[key]}`);
    }
  }
}

// Cau 10: Lay danh sach ten san pham dang ban va con hang
const sellingInStockNames = products
  .filter((p) => p.isAvailable === true && p.quantity > 0)
  .map((p) => p.name);
log("Cau 10 - dang ban va con hang", sellingInStockNames);

const outputEl = document.getElementById("output");
if (outputEl) {
  outputEl.textContent = lines.join("\n");
}
