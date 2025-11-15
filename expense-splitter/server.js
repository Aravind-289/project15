const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // allows frontend (localhost:3000 or file://) to talk to backend
app.use(bodyParser.json());

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/expenseSplitter", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.error(err));

// Example schema and model
const ExpenseSchema = new mongoose.Schema({
  description: String,
  payer: String,
  amount: Number
});
const Expense = mongoose.model("Expense", ExpenseSchema);

// Routes
app.get("/", (req, res) => res.send("Backend running!"));

// Get all expenses
app.get("/expenses", async (req, res) => {
  const expenses = await Expense.find();
  res.json(expenses);
});

// Add new expense
app.post("/expenses", async (req, res) => {
  const { description, payer, amount } = req.body;
  const expense = new Expense({ description, payer, amount });
  await expense.save();
  res.json({ message: "Expense added", expense });
});

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
