const { Router } = require("express");
const lesson = require("../controllers/lessonController.js");
const { protect, optionalProtect, authorize } = require("../middleware/auth.js");
const { uploadVideo } = require("../middleware/upload.js");

const router = Router();

router.get("/lessons/course/:courseId", protect, lesson.getLessonsByCourse);
router.get("/lessons/:id", protect, lesson.getLessonById);
router.get("/lessons/:id/video", optionalProtect, lesson.streamLessonVideo);
router.post(
    "/lessons",
    protect,
    authorize("instructor", "admin"),
    uploadVideo.single("video"),
    lesson.createLesson
);
router.put(
    "/lessons/reorder",
    protect,
    authorize("instructor", "admin"),
    lesson.reorderLessons
);
router.put(
    "/lessons/:id",
    protect,
    authorize("instructor", "admin"),
    uploadVideo.single("video"),
    lesson.updateLesson
);
router.delete(
    "/lessons/:id",
    protect,
    authorize("instructor", "admin"),
    lesson.deleteLesson
);

module.exports = { lessonRouter: router };
