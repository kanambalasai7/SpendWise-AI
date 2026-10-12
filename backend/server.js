require("dotenv").config();
console.log(process.env.GEMINI_API_KEY ? "Gemini Key Loaded ✅" : "Gemini Key Missing ❌");

const cors = require("cors");
const express = require("express");
const connectDB = require("./config/db");
const expenseRoutes = require("./routes/expenses");
const groupRoutes = require("./routes/groups");
const authRoutes = require("./routes/authRoutes");
const receiptRoutes=require("./routes/receiptRoutes");
const app = express();
connectDB();

app.use(cors());
app.use(express.json());
app.use((req, res, next) => {

  console.log("Request Received");

  next();

});

const PORT = 5000;

app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});

app.get("/users", (req, res) => {
  res.json([
    {
      id: 1,
      name: "Khushboo",
    },
    {
      id: 2,
      name: "Riya",
    },
  ]);
});

app.use("/expenses", expenseRoutes);
app.use("/groups", groupRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/receipt",receiptRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


