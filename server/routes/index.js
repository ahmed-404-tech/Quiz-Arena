const router = require('express').Router();
const userRouter = require('./user.routes');
const CategoryRouter = require('./category.routes');
const QuestionRouter = require('./question.routes');
const ResultRouter = require('./result.routes');

router.use('/auth', userRouter);
router.use('/category', CategoryRouter);
router.use('/question', QuestionRouter);
router.use('/result', ResultRouter);

module.exports = router;