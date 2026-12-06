import AttemptsDao from "./dao";
import QuestionsDao from "../Questions/dao";
import QuizzesDao from "../Quizzes/dao";

export default function AttemptRoutes(app) {
    const dao = AttemptsDao();
    const questionsDao = QuestionsDao();
    const quizzesDao = QuizzesDao();

    const gradeAnswer = (question, answer) => {
        if (question.type === "MULTIPLE_CHOICE") {
            const correctChoice = question.choices.find((c) => c.correct);
            return correctChoice && correctChoice.text === answer;
        }
        if (question.type === "TRUE_FALSE") {
            return String(question.trueFalseAnswer) === answer;
        }
        if (question.type === "FILL_BLANK") {
            const normalized = (answer || "").trim().toLowerCase();
            return question.possibleAnswers.some(
                (possible) => possible.trim().toLowerCase() === normalized,
            );
        }
        return false;
    };

    const findMyAttempts = async (req, res) => {
        const { quizId } = req.params;
        const currentUser = req.session["currentUser"];
        if (!currentUser) {
            res.sendStatus(401);
            return;
        }
        const attempts = await dao.findAttemptsForUserAndQuiz(currentUser._id, quizId);
        const count = await dao.countAttempts(currentUser._id, quizId);
        res.json({ lastAttempt: attempts[0] || null, attemptCount: count });
    };

    const submitAttempt = async (req, res) => {
        const { quizId } = req.params;
        const currentUser = req.session["currentUser"];
        if (!currentUser) {
            res.sendStatus(401);
            return;
        }

        const quiz = await quizzesDao.findQuizById(quizId);
        const attemptCount = await dao.countAttempts(currentUser._id, quizId);
        const maxAttempts = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
        if (attemptCount >= maxAttempts) {
            res.status(400).json({ message: "No attempts remaining" });
            return;
        }

        const questions = await questionsDao.findQuestionsForQuiz(quizId);
        const { answers } = req.body;

        let score = 0;
        const gradedAnswers = questions.map((question) => {
            const given = answers[question._id] ?? "";
            const correct = gradeAnswer(question, given);
            if (correct) {
                score += question.points;
            }
            return { question: question._id, answer: given, correct };
        });

        const attempt = await dao.createAttempt({
            quiz: quizId,
            user: currentUser._id,
            answers: gradedAnswers,
            score,
        });

        res.json(attempt);
    };

    app.get("/api/quizzes/:quizId/attempts/mine", findMyAttempts);
    app.post("/api/quizzes/:quizId/attempts", submitAttempt);
}