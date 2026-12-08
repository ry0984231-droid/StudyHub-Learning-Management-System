const { Router } = require("express");
const auth = require("../controllers/authController.js");
const { protect } = require("../middleware/auth.js");
const { loginSchema, registerSchema, validateBody } = require("../middleware/validate.js");

const router = Router();

router.post("/auth/register", validateBody(registerSchema), auth.register);
router.post("/auth/login", validateBody(loginSchema), auth.login);
router.post("/auth/google", auth.googleLogin);
router.get("/auth/me", protect, auth.getMe);
router.post("/auth/forgot-password", auth.forgotPassword);
router.post("/auth/verify-otp", auth.verifyOtp);
router.post("/auth/reset-password", auth.resetPassword);
router.put("/auth/profile", protect, auth.updateProfile);
router.put("/auth/change-password", protect, auth.changePassword);

module.exports = { authRouter: router };
