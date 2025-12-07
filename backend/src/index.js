// backend/src/index.js

const express = require("express");
const cors = require("cors");
const { loadSalesData } = require("./utils/csvLoader");
const { setSalesData } = require("./services/salesService");
const salesRoutes = require("./routes/salesRoutes");

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

// Routes
app.use("/api/sales", salesRoutes);

// Start server after loading CSV
loadSalesData()
  .then((data) => {
    setSalesData(data);
    app.listen(PORT, () => {
      console.log(`Backend server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to load sales data:", err);
    process.exit(1);
  });
