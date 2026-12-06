import QuestionsDao from "./dao";
import QuizzesDao from "../Quizzes/dao";

export default function QuestionRoutes(app) {
    const dao = QuestionsDao();
    const quizzesDao = QuizzesDao();

    const updateQuizPoints = async (quizId) => {
        const questions = await dao.findQuestionsForQuiz(quizId);
        const total = questions.reduce((sum, q) => sum + (q.points || 0), 0);
        await quizzesDao.updateQuiz(quizId, { points: total });
    };

    const createQuestionForQuiz = async (req, res) => {
        const { quizId } = req.params;
        const newQuestion = await dao.createQuestion(quizId, req.body);
        await updateQuizPoints(quizId);
        res.json(newQuestion);
    };

    const updateQuestion = async (req, res) => {
        const { questionId } = req.params;
        const status = await dao.updateQuestion(questionId, req.body);
        if (req.body.quiz) {
            await updateQuizPoints(req.body.quiz);
        }
        res.send(status);
    };

    const deleteQuestion = async (req, res) => {
        const { questionId, quizId } = req.params;
        const status = await dao.deleteQuestion(questionId);
        await updateQuizPoints(quizId);
        res.send(status);
    };

    app.post("/api/quizzes/:quizId/questions", createQuestionForQuiz);
    app.put("/api/questions/:questionId", updateQuestion);
    app.delete("/api/quizzes/:quizId/questions/:questionId", deleteQuestion);
}