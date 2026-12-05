import model from "./TodoModel";
import { v4 as uuidv4 } from "uuid";

export default function Todos(app) {
    app.get("/lab6/todos", async (req, res) => {
        const { completed } = req.query;
        if (completed !== undefined) {
            const completedBool = completed === "true";
            res.json(await model.find({ completed: completedBool }));
            return;
        }
        res.json(await model.find());
    });

    app.post("/lab6/todos", async (req, res) => {
        const newTodo = { ...req.body, _id: uuidv4() };
        res.json(await model.create(newTodo));
    });

    app.get("/lab6/todos/:id", async (req, res) => {
        res.json(await model.findById(req.params.id));
    });

    app.put("/lab6/todos/:id", async (req, res) => {
        const status = await model.updateOne(
            { _id: req.params.id },
            { $set: req.body },
        );
        res.json(status);
    });

    app.delete("/lab6/todos/:id", async (req, res) => {
        const status = await model.deleteOne({ _id: req.params.id });
        res.json(status);
    });
}