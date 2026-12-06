import QuizzesDao from "./dao";
import QuestionsDao from "../Questions/dao";

export default function QuizRoutes(app) {
    const dao = QuizzesDao();
    const questionsDao = QuestionsDao();

    const findQuizzesForCourse = async (req, res) => {
        const { courseId } = req.params;
        const quizzes = await dao.findQuizzesForCourse(courseId);
        res.json(quizzes);
    };

    const findQuizById = async (req, res) => {
        const quiz = await dao.findQuizById(req.params.quizId);
        res.json(quiz);
    };

    const createQuizForCourse = async (req, res) => {
        const { courseId } = req.params;
        const newQuiz = await dao.createQuiz(courseId, req.body);
        res.json(newQuiz);
    };

    const updateQuiz = async (req, res) => {
        const { quizId } = req.params;
        const status = await dao.updateQuiz(quizId, req.body);
        res.send(status);
    };

    const deleteQuiz = async (req, res) => {
        const status = await dao.deleteQuiz(req.params.quizId);
        res.send(status);
    };

    const findQuestionsForQuiz = async (req, res) => {
        const questions = await questionsDao.findQuestionsForQuiz(req.params.quizId);
        res.json(questions);
    };

    app.get("/api/courses/:courseId/quizzes", findQuizzesForCourse);
    app.post("/api/courses/:courseId/quizzes", createQuizForCourse);
    app.get("/api/quizzes/:quizId", findQuizById);
    app.put("/api/quizzes/:quizId", updateQuiz);
    app.delete("/api/quizzes/:quizId", deleteQuiz);
    app.get("/api/quizzes/:quizId/questions", findQuestionsForQuiz);
}