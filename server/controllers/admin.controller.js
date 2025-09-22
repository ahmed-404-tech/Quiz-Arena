const User = require('../models/User');

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
        console.log(error);
    }
}

const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id).select('-password');
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
        console.log(error);
    }
}

const getUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
        console.log(error);
    }
}

const bandUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        user.banned = !user.banned;
        await user.save();
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
        console.log(error);
    }
}

module.exports = {
    getAllUsers,
    deleteUser,
    getUser,
    bandUser
}