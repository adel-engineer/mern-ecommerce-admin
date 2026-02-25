const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const {
  checkout,
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
  getDashboardStats,
  exportOrdersCSV
} = require("../controllers/orderController");

// USER ROUTES
router.post("/checkout", auth, checkout);
router.get("/", auth, getUserOrders);

// ADMIN ROUTES
router.get("/admin", auth, admin, getAllOrders);
router.put("/admin/:id/status", auth, admin, updateOrderStatus);
router.delete("/admin/:id", auth, admin, deleteOrder);
router.get("/admin/stats", auth, admin, getDashboardStats);
router.get("/admin/export", auth, admin, exportOrdersCSV);

module.exports = router;