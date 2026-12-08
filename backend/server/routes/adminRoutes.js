const { Router } = require("express");
const admin = require("../controllers/adminController.js");
const { protect, authorize } = require("../middleware/auth.js");

const router = Router();

router.get(
    "/admin/metrics",
    protect,
    authorize("admin"),
    admin.getAdminMetrics
);
router.get(
    "/admin/users",
    protect,
    authorize("admin"),
    admin.getAllUsers
);
router.put(
    "/admin/users/:id/role",
    protect,
    authorize("admin"),
    admin.updateUserRole
);
router.delete(
    "/admin/users/:id",
    protect,
    authorize("admin"),
    admin.deleteUser
);

module.exports = { adminRouter: router };
