import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
    {
        _id: String,
        title: String,
        completed: Boolean,
    },
    { collection: "lab6todos" },
);

export default todoSchema;