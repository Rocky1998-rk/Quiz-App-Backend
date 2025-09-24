
import express from "express";
import { submitQuiz, getUserResults, getAllResults } from "../controllers/resultController.js";
import { admin, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/submit", protect, submitQuiz);
router.get("/myResults", protect, getUserResults);
router.get("/", protect, admin, getAllResults);

export default router;
