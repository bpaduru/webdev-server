import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function QuestionsDao() {
    const findQuestionsForQuiz = (quizId) => model.find({ quiz: quizId });
    const createQuestion = (quizId, question) => {
        const newQuestion = {
            title: "New Question",
            type: "MULTIPLE_CHOICE",
            points: 1,
            question: "",
            choices: [
                { text: "Choice 1", correct: true },
                { text: "Choice 2", correct: false },
            ],
            ...question,
            quiz: quizId,
            _id: uuidv4(),
        };
        return model.create(newQuestion);
    };
    const updateQuestion = (questionId, updates) =>
        model.updateOne({ _id: questionId }, { $set: updates });
    const deleteQuestion = (questionId) => model.deleteOne({ _id: questionId });

    return {
        findQuestionsForQuiz,
        createQuestion,
        updateQuestion,
        deleteQuestion,
    };
}