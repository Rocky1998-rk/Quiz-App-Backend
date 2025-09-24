
import express from "express";
import { createQuiz, getQuizzes, getQuizById } from "../controllers/quizController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getQuizzes);
router.get("/:id", getQuizById);
router.post("/", protect, admin, createQuiz);

export default router;
