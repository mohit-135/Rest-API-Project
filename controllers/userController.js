const mongoose = require('mongoose');
const User = require('../models/User');
const { renderUsersList } = require('../views/userView');

function isValidObjectId(id) {
    return mongoose.Types.ObjectId.isValid(id);
}

function pickUserFields(body) {
    return {
        first_name: body.first_name,
        last_name: body.last_name,
        email: body.email,
        job_title: body.job_title,
        gender: body.gender,
    };
}

function pickDefinedUserFields(body) {
    return Object.fromEntries(
        Object.entries(pickUserFields(body)).filter((entry) => entry[1] !== undefined)
    );
}

async function renderUsersPage(req, res, next) {
    try {
        const users = await User.find({}).sort({ createdAt: -1 });
        return res.send(renderUsersList(users));
    } catch (err) {
        return next(err);
    }
}

async function getAllUsers(req, res, next) {
    try {
        const users = await User.find({}).sort({ createdAt: -1 });
        res.setHeader('X-my-name', 'mohitsuthar');
        return res.json(users);
    } catch (err) {
        return next(err);
    }
}

async function getUserById(req, res, next) {
    try {
        if (!isValidObjectId(req.params.id)) {
            return res.status(400).json({ error: 'Invalid user id' });
        }

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        return res.json(user);
    } catch (err) {
        return next(err);
    }
}

async function createUser(req, res, next) {
    try {
        const body = req.body;
        const email = body.email && body.email.trim().toLowerCase();

        if (!body.first_name || !email) {
            return res.status(400).json({ error: 'First name and email are required' });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({ error: 'A user with this email already exists' });
        }

        const user = await User.create({
            ...pickUserFields(body),
            email,
        });

        return res.status(201).json({ message: 'User created successfully', user });
    } catch (err) {
        return next(err);
    }
}

async function updateUser(req, res, next) {
    try {
        if (!isValidObjectId(req.params.id)) {
            return res.status(400).json({ error: 'Invalid user id' });
        }

        const updates = pickDefinedUserFields(req.body);

        const user = await User.findByIdAndUpdate(req.params.id, updates, {
            new: true,
            runValidators: true,
        });

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        return res.json({ message: 'User updated successfully', user });
    } catch (err) {
        return next(err);
    }
}

async function deleteUser(req, res, next) {
    try {
        if (!isValidObjectId(req.params.id)) {
            return res.status(400).json({ error: 'Invalid user id' });
        }

        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        return res.json({ message: 'User deleted successfully' });
    } catch (err) {
        return next(err);
    }
}

module.exports = {
    renderUsersPage,
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
};
