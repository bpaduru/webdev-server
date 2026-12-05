import mongoose from "mongoose";

export default function Connection(app) {
    app.get("/lab6/connection", (req, res) => {
        const state = mongoose.connection.readyState;
        const connected = state === 1;
        res.json({
            connected,
            state,
            message: connected
                ? "Connected to MongoDB"
                : "Not connected to MongoDB",
        });
    });
}