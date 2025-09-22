const { addQuestion, getAllQuestions, getRandomQuestion, checkAnswer } = require('../controllers/question.controller');
const router = require('express').Router();
const {authMiddleware, adminMiddleware} = require('../middlewares/auth.middleware');

router.post('/add', authMiddleware, adminMiddleware, addQuestion);
router.get('/all', authMiddleware, getAllQuestions);
router.get('/random', authMiddleware, getRandomQuestion);
router.post('/check-answer', authMiddleware, checkAnswer);

module.exports = router;