const express = require("express");
const router = express.Router();
const { placeOrder, getAllOrders, updateOrderStatus } = require("../controllers/orderController");

router.post("/place", placeOrder);
router.get("/all", getAllOrders);
router.put("/:id/status", updateOrderStatus);

module.exports = router;
