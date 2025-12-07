// backend/src/routes/salesRoutes.js

const express = require("express");
const { getSalesHandler } = require("../controllers/salesController");

const router = express.Router();

// GET /api/sales?search=&region=&gender=&ageMin=&ageMax=&productCategory=&tags=&paymentMethod=&dateFrom=&dateTo=&sortBy=&sortOrder=&page=&limit=
router.get("/", getSalesHandler);

module.exports = router;
