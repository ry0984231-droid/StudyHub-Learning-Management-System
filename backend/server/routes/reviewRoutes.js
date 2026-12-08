const { Router } = require("express");
const review = require("../controllers/reviewController.js");
const { protect } = require("../middleware/auth.js");

const router = Router();

router.get(
    "/reviews/course/:courseId",
    review.getCourseReviews
);
router.post("/reviews", protect, review.addReview);

module.exports = { reviewRouter: router };
