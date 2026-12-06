import mongoose from "mongoose";

const attemptSchema = new mongoose.Schema(
    {
        _id: String,
        quiz: String,
        user: String,
        answers: [
            {
                question: String,
                answer: String,
                correct: Boolean,
            },
        ],
        score: Number,
        submittedAt: Date,
    },
    { collection: "attempts" },
);

export default attemptSchema;