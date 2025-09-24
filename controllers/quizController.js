
import Quiz from "../models/Quiz.js";

// ================== Create Quiz Controller Here =============

export const createQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ message:"Create Quiz Successful ", quiz:quiz });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================== Get All Quizzes Controller Here =============

export const getQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find().populate("createdBy", "name email");
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================== Get Quiz By ID Controller Here =============

export const getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    res.json(quiz);
  } catch (error) {
    res.status(404).json({ message: "Quiz not found" });
  }
};
