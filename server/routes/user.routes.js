const router = require('express').Router();
const { register, login } = require('../controllers/user.controller');
const { getAllUsers, deleteUser, bandUser } = require('../controllers/admin.controller');
const { adminMiddleware, authMiddleware } = require('../middlewares/auth.middleware');

router.post('/register', register);
router.post('/login', login);
router.post('/admin', adminMiddleware, authMiddleware, getAllUsers);
router.delete('/admin/:id', adminMiddleware, authMiddleware, deleteUser);
router.put('/admin/:id', adminMiddleware, authMiddleware, bandUser);

module.exports = router; 