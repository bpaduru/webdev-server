import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function AttemptsDao() {
    const findAttemptsForUserAndQuiz = (userId, quizId) =>
        model.find({ user: userId, quiz: quizId }).sort({ submittedAt: -1 });
    const countAttempts = (userId, quizId) =>
        model.countDocuments({ user: userId, quiz: quizId });
    const createAttempt = (attempt) => {
        const newAttempt = { ...attempt, _id: uuidv4(), submittedAt: new Date() };
        return model.create(newAttempt);
    };

    return {
        findAttemptsForUserAndQuiz,
        countAttempts,
        createAttempt,
    };
}