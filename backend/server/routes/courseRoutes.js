const { Router } = require("express");
const course = require("../controllers/courseController.js");
const { protect, optionalProtect, authorize } = require("../middleware/auth.js");

const router = Router();

router.get("/home/overview", course.getHomeOverview);
router.get("/courses", course.getCourses);
router.get("/courses/categories", course.getCourseCategories);
router.get(
    "/instructor/courses",
    protect,
    authorize("instructor", "admin"),
    course.getInstructorCourses
);
router.get("/courses/:id", optionalProtect, course.getCourseById);
router.post(
    "/courses",
    protect,
    authorize("instructor", "admin"),
    course.createCourse
);
router.put(
    "/courses/:id",
    protect,
    authorize("instructor", "admin"),
    course.updateCourse
);
router.delete(
    "/courses/:id",
    protect,
    authorize("instructor", "admin"),
    course.deleteCourse
);

module.exports = { courseRouter: router };
