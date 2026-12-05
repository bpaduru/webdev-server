import UsersDao from "./dao";

export default function UserRoutes(app) {
    const dao = UsersDao();

    const signup = async (req, res) => {
        const existing = await dao.findUserByUsername(req.body.username);
        if (existing) {
            res.status(400).json({ message: "Username already taken" });
            return;
        }
        const currentUser = await dao.createUser(req.body);
        req.session["currentUser"] = currentUser;
        res.json(currentUser);
    };

    const signin = async (req, res) => {
        const { username, password } = req.body;
        const currentUser = await dao.findUserByCredentials(username, password);
        if (!currentUser) {
            res.status(401).json({ message: "Unable to login. Try again later." });
            return;
        }
        req.session["currentUser"] = currentUser;
        res.json(currentUser);
    };

    const profile = async (req, res) => {
        const currentUser = req.session["currentUser"];
        if (!currentUser) {
            res.sendStatus(401);
            return;
        }
        res.json(currentUser);
    };

    const signout = async (req, res) => {
        req.session.destroy();
        res.sendStatus(200);
    };

    const updateUser = async (req, res) => {
        const { userId } = req.params;
        const userUpdates = req.body;
        await dao.updateUser(userId, userUpdates);
        const currentUser = req.session["currentUser"];
        if (currentUser && currentUser._id === userId) {
            req.session["currentUser"] = { ...currentUser, ...userUpdates };
        }
        res.json(currentUser);
    };

    const findAllUsers = async (req, res) => {
        const { role, name } = req.query;
        if (role) {
            res.json(await dao.findUsersByRole(role));
            return;
        }
        if (name) {
            res.json(await dao.findUsersByPartialName(name));
            return;
        }
        res.json(await dao.findAllUsers());
    };

    const findUserById = async (req, res) => {
        res.json(await dao.findUserById(req.params.userId));
    };

    const deleteUser = async (req, res) => {
        const status = await dao.deleteUser(req.params.userId);
        res.json(status);
    };

    const createUser = async (req, res) => {
        const user = await dao.createUser(req.body);
        res.json(user);
    };

    app.post("/api/users/signup", signup);
    app.post("/api/users/signin", signin);
    app.post("/api/users/signout", signout);
    app.get("/api/users/profile", profile);
    app.put("/api/users/:userId", updateUser);
    app.get("/api/users", findAllUsers);
    app.get("/api/users/:userId", findUserById);
    app.delete("/api/users/:userId", deleteUser);
    app.post("/api/users", createUser);
}