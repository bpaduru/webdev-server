import mongoose from "mongoose";
import schema from "./TodoSchema";

const model = mongoose.model("Lab6TodoModel", schema);
export default model;