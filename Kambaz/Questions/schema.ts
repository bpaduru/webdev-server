import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
    {
        _id: String,
        quiz: String,
        type: {
            type: String,
            enum: ["MULTIPLE_CHOICE", "TRUE_FALSE", "FILL_BLANK"],
            default: "MULTIPLE_CHOICE",
        },
        title: String,
        points: { type: Number, default: 1 },
        question: String,
        choices: [{ text: String, correct: Boolean }],
        trueFalseAnswer: Boolean,
        possibleAnswers: [String],
    },
    { collection: "questions" },
);

export default questionSchema;