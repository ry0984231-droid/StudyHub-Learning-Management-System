const { Router } = require("express");
const notification = require("../controllers/notificationController.js");
const { protect } = require("../middleware/auth.js");

const router = Router();

router.get(
    "/notifications",
    protect,
    notification.getNotifications
);
router.put(
    "/notifications/read-all",
    protect,
    notification.markAllNotificationsRead
);
router.put(
    "/notifications/:id/read",
    protect,
    notification.markNotificationRead
);

module.exports = { notificationRouter: router };
