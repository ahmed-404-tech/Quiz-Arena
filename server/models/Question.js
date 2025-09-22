const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    questionText: {type: String, required: true},
    category: {type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true},
    options: {type: [String], required: true},
    correctAnswer: {type: String, required: true},
    createdBy: {type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
}, {timestamps: true});

const Question = mongoose.model('Question', questionSchema);

module.exports = Question;