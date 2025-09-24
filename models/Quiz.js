import mongoose from "mongoose";

const quizSchema = new mongoose.Schema(
    
    {

  title: { 
    type: String, 
    required: true
 },
  questions: [
    {
      question: String,
      options: [String],
      correctAnswer: Number   
    }
  ],

  createdBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User" 
}

},

{ timestamps: true }

);

export default mongoose.model("Quiz", quizSchema);
