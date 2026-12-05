import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema(
    {
        _id: String,
        title: String,
        course: String,
        points: Number,
        due: Date,
        available: Date,
        description: String,
    },
    { collection: "assignments" },
);

export default assignmentSchema;