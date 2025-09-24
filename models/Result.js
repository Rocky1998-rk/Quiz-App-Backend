import mongoose from "mongoose";

const resultSchema = new mongoose.Schema(
  {
    
  user: { type: mongoose.Schema.Types.ObjectId,
  ref: "User", 
  required: true 
},

  quiz: { type: mongoose.Schema.Types.ObjectId,
  ref: "Quiz", 
  required: true 
    },

  correct: { 
    type: Number, 
    required: true 
  },

  incorrect: { 
    type: Number, 
    required: true 
  },

  attempted: { 
      type: Number, 
      default: 0 
    },

    skipped: { 
      type: Number, 
      default: 0 
    },

  total: { 
    type: Number, 
    required: true 
  },

  score: { 
    type: Number, 
    required: true 
  },
},

{ timestamps: true }

);

export default mongoose.model("Result", resultSchema);
