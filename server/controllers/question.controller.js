const Question = require('../models/Question');
const User = require('../models/User');
const Category = require('../models/Category');
const mongoose = require('mongoose');

const addQuestion = async (req, res) => {
    const { questionText, correctAnswer, category, options } = req.body;
    const userId = req.user.userId;

    if (!questionText || !correctAnswer || !category || !options || options.length < 2) {
        return res.status(400).json({ message: 'Invalid request' });
    }

    try {
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const categoryObj = await Category.findById(category);
        if (!categoryObj) {
            return res.status(404).json({ message: 'Category not found' });
        }

        if (!options.includes(correctAnswer)) {
            return res.status(400).json({ message: 'Correct answer must be included in options.' });
        }


        const question = new Question({
            questionText,
            correctAnswer,
            category,
            options,
            createdBy: userId,
        });

        await question.save();
        res.status(201).json(question);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

const getAllQuestions = async (req, res) => {
    try {
        const questions = await Question.find()
            .populate('category', 'name icon')
            .populate('createdBy', 'username')
            .lean();
        if (questions.length === 0) {
            return res.status(404).json({ message: 'No questions found' });
        }
        res.json(questions);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

const getRandomQuestion = async (req, res) => {
    const { categoryId } = req.params;
    try {
        const question = await Question.aggregate([
            { $match: { category: new mongoose.Types.ObjectId(categoryId) } },
            { $sample: { size: 1 } },
        ])

        if (!question.length) {
            return res.status(404).json({ message: 'No questions found for this category.' });
        }

        const shuffledOptions = shuffleArray([...question[0].options]);

        res.status(200).json({
            ...question[0],
            options: shuffledOptions,
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
}

const checkAnswer = async (req, res) => {
    const { questionId, selectedAnswer } = req.body;

    if (!questionId || !selectedAnswer) {
        return res.status(400).json({ message: 'Question ID and selected answer are required.' });
    }

    try {
        const question = await Question.findById(questionId);

        if (!question) {
            return res.status(404).json({ message: 'Question not found.' });
        }

        const isCorrect = question.correctAnswer === selectedAnswer;

        res.status(200).json({
            isCorrect,
            correctAnswer: question.correctAnswer,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
}

module.exports = {
    addQuestion,
    getAllQuestions,
    getRandomQuestion,
    checkAnswer
}