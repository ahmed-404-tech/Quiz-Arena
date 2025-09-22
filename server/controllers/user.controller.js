const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const register = async (req, res) => {
    const { username, password, email } = req.body;
    try {
        const user = await User.create({ username, password, email });
        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({ error: error.message });
        console.log(error);
    }
}

const login = async (req, res) => {
    const {username, password} = req.body;

    try {
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        if (user.banned) {
            return res.status(401).json({ error: 'User is banned' });
        }

        const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.status(200).json({ message: 'Logged in successfully', token: token });
    } catch (error) {
        res.status(500).json({ error: error.message });
        console.log(error);
    }
}

const getProfile = async (req, res) => {
    const userId = req.user.userId;
    try {
        const user = await User.findById(userId).select('-password');
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        if (user.banned) {
            return res.status(401).json({ error: 'User is banned' });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
        console.log(error);
    }
}

const updateProfile = async (req, res) => {
    const userId = req.user.userId;
    const { username, password, email } = req.body;
    try {
        const user = await User.findById(userId).select('-password');
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        if (user.banned) {
            return res.status(401).json({ error: 'User is banned' });
        }
        user.username = username || user.username;
        user.password = password || user.password;
        user.email = email || user.email;
        await user.save();
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
        console.log(error);
    }
}

module.exports = { register, login, getProfile, updateProfile };