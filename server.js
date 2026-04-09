const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const inventory = [
  { id: 1, name: "Apple", category: "Fruit", price: 30 },
  { id: 2, name: "Banana", category: "Fruit", price: 10 },
  { id: 3, name: "Milk", category: "Dairy", price: 50 },
  { id: 4, name: "Cheese", category: "Dairy", price: 120 },
  { id: 5, name: "Rice", category: "Grain", price: 60 },
];

app.get("/search", (req, res) => {
  let { q, category, minPrice, maxPrice } = req.query;

  let results = inventory;

  if (q) {
    results = results.filter(item =>
      item.name.toLowerCase().includes(q.toLowerCase())
    );
  }

  if (category) {
    results = results.filter(item =>
      item.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (minPrice) {
    results = results.filter(item => item.price >= Number(minPrice));
  }

  if (maxPrice) {
    results = results.filter(item => item.price <= Number(maxPrice));
  }

  res.json(results);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});