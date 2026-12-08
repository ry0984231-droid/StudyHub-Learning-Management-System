const { Router } = require("express");
const enrollment = require("../controllers/enrollmentController.js");
const { protect, authorize } = require("../middleware/auth.js");

const router = Router();

router.get("/enrollments/mine", protect, enrollment.getMyEnrollments);
router.get(
    "/enrollments/check/:courseId",
    protect,
    enrollment.checkEnrollment
);
router.post(
    "/enrollments/enroll",
    protect,
    authorize("student"),
    enrollment.enrollCourse
);
router.post(
    "/enrollments/complete-lesson",
    protect,
    enrollment.completeLesson
);
router.get(
    "/enrollments/activity",
    protect,
    enrollment.getMyLearningActivity
);

module.exports = { enrollmentRouter: router };
