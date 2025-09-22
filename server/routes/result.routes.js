const { submitResult, getUserResults } = require('../controllers/result.controller');
const router = require('express').Router();
const { authMiddleware } = require('../middlewares/auth.middleware');

router.post('/submit', authMiddleware, submitResult);
router.get('/user/:userId', authMiddleware, getUserResults);

module.exports = router;