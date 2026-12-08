const { Router } = require("express");
const quiz = require("../controllers/quizController.js");
const { protect, authorize } = require("../middleware/auth.js");

const router = Router();

router.get("/quizzes", protect, quiz.getQuizzes);
router.get("/quizzes/:id", protect, quiz.getQuizById);
router.post("/quizzes/:id/submit", protect, quiz.submitQuiz);
router.get("/quizzes/:id/results", protect, quiz.getQuizResults);
router.post(
    "/quizzes",
    protect,
    authorize("instructor", "admin"),
    quiz.createQuiz
);
router.put(
    "/quizzes/:id",
    protect,
    authorize("instructor", "admin"),
    quiz.updateQuiz
);
router.delete(
    "/quizzes/:id",
    protect,
    authorize("instructor", "admin"),
    quiz.deleteQuiz
);

module.exports = { quizRouter: router };
