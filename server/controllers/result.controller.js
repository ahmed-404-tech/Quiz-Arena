const Result = require("../models/Result");
const Question = require("../models/Question");

const submitResult = async (req, res) => {
    const userId = req.user.userId;
    const { quizCategory, answers } = req.body;

    if (!quizCategory || !Array.isArray(answers) || answers.length === 0) {
        return res.status(400).json({ message: "Invalid request" });
    }

    try {
        let score = 0;
        let correctAnswers = 0;
        let wrongAnswers = 0;
        const formattedAnswers = [];

        for (const answer of answers) {
            const question = await Question.findById(answer.question);
            if (!question) continue;

            const isCorrect = question.correctAnswer === answer.selectedAnswer;
            if (isCorrect) {
                score++;
                correctAnswers++;
            } else {
                wrongAnswers++;
            }

            formattedAnswers.push({
                question: question._id,
                selectedAnswer: answer.selectedAnswer,
                isCorrect
            });
        }

        const percentage = ((correctAnswers / answers.length) * 100).toFixed(2);

        const result = new Result({
            user: userId,
            quizCategory,
            answers: formattedAnswers,
            score,
        });

        await result.save();

        res.status(201).json({
            message: "Result submitted successfully",
            result,
            correctAnswers,
            wrongAnswers,
            totalQuestions: answers.length,
            percentage: percentage,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

const getUserResults = async (req, res) => {
    const userId = req.user.userId;

    try {
        const results = await Result.find({ user: userId })
            .populate('quizCategory', 'categoryName')
            .sort({ date: -1 });

        if (results.length === 0) {
            return res.status(404).json({ message: 'No results found for this user.' });
        }

        res.status(200).json(results);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

module.exports = {
    submitResult,
    getUserResults,
}
