import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import quizRoutes from "./routes/quizRoutes.js";
import resultRoutes from "./routes/resultRoutes.js";

dotenv.config({ quiet: true });
connectDB();

const app = express();
app.use(cors(
    { origin: "https://quiz-app-frontend-jade.vercel.app" ,
    credentials: true ,
    methods: ["GET","POST","PUT","DELETE"],
    exposedHeaders:["Authorization"],
    }));


app.use(express.json());

// ======== Routes Here ======== //
app.use("/api/auth", authRoutes);
app.use("/api/quizzes", quizRoutes);
app.use("/api/results", resultRoutes);


const PORT = process.env.PORT || 7000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
