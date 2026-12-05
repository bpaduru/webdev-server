import mongoose from "mongoose";

export default function Connection(app) {
    app.get("/lab6/status", (req, res) => {
        const state = mongoose.connection.readyState;
        const connected = state === 1;
        const configured = !!process.env.DATABASE_CONNECTION_STRING;
        res.json({
            mongo: connected,
            configured,
            state,
            message: connected
                ? "Connected to MongoDB"
                : configured
                    ? "Not connected to MongoDB"
                    : "DATABASE_CONNECTION_STRING is not set",
        });
    });
}