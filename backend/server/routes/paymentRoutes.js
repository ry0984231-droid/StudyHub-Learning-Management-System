const { Router } = require("express");
const payment = require("../controllers/paymentController.js");
const { protect, authorize } = require("../middleware/auth.js");

const router = Router();

router.post("/payments/create-order", protect, payment.createOrder);
router.post("/payments/verify", protect, payment.verifyPayment);
router.get("/payments/history", protect, payment.getPaymentHistory);
router.get(
    "/admin/payments",
    protect,
    authorize("admin"),
    payment.getAdminPaymentHistory
);

module.exports = { paymentRouter: router };
