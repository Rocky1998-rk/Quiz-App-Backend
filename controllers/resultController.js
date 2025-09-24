
import Result from "../models/Result.js";
import Quiz from "../models/Quiz.js";


// ================== Submit Quiz Controller Here =============

export const submitQuiz = async (req, res) => {
  try {
    const { quizId, answers } = req.body; 

    const quiz = await Quiz.findById(quizId);
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });

    let correct = 0;
    let incorrect = 0;
    let attempted = 0;
    let skipped = 0;

    quiz.questions.forEach((q) => {
      const userAnswer = answers.find((a) => a.questionId == q._id.toString());

      if (!userAnswer || userAnswer.selectedOption === null) {

        // ========= answer skipped===========
        skipped++;
      } else {
        attempted++;
        if (userAnswer.selectedOption === q.correctAnswer) {
          correct++;
        } else {
          incorrect++;
        }
      }
    });

    const percentage = ((correct / quiz.questions.length) * 100).toFixed(2);
    const status = correct >= Math.ceil(quiz.questions.length * 0.4) ? "Pass" : "Fail"; 

    //===================== 40% passing criteria example =============

    const result = await Result.create({
      user: req.user._id,
      quiz: quizId,
      correct,
      incorrect,
      attempted,
      skipped,
      total: quiz.questions.length,
      score: correct,
      percentage,
      status,
    });

    res.status(201).json({ message: "Result saved successfully", result });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ================== Get User Results Controller Here =============

export const getUserResults = async (req, res) => {
  try {
    const results = await Result.find({ user: req.user._id }).populate("quiz", "title");
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ================ Get All Results Admin ====================

export const getAllResults = async (req, res) => {
  try {
    const results = await Result.find().populate("quiz user");
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};