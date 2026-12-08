const { Router } = require("express");
const admin = require("../controllers/adminController.js");
const { protect, authorize } = require("../middleware/auth.js");

const router = Router();

router.get(
    "/instructor/stats",
    protect,
    authorize("instructor", "admin"),
    admin.getInstructorDashboardStats
);
router.get(
    "/instructor/students",
    protect,
    authorize("instructor", "admin"),
    admin.getInstructorStudents
);

module.exports = { instructorRouter: router };
