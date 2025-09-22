const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    quizCategory: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    answers: [
        {
            question: { type: mongoose.Schema.Types.ObjectId, ref: 'Question', required: true },
            selectedAnswer: { type: String, required: true },
            isCorrect: { type: Boolean, required: true }
        }
    ],
    score: { type: Number, required: true },
    date: { type: Date, required: true, default: Date.now },
})

const Result = mongoose.model('Result', resultSchema);

module.exports = Result;