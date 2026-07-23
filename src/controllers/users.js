const mongoose = require('mongoose');
const User = require('../models/user');

function isValidId(id) {
    return mongoose.isObjectIdOrHexString(id);
}

async function getUsers(request, response) {
    const users = await User.find().populate('borrowedBooks');
    response.json(users);
}

async function getUser(request, response) {
    if (!isValidId(request.params.user_id)) {
        response.status(404).json({ error: 'User not found' });
        return;
    }

    const user = await User.findById(request.params.user_id).populate('borrowedBooks');

    if (!user) {
        response.status(404).json({ error: 'User not found' });
        return;
    }

    response.json(user);
}

async function createUser(request, response) {
    const user = await User.create(request.body);
    response.status(201).json(user);
}

async function updateUser(request, response) {
    if (!isValidId(request.params.user_id)) {
        response.status(404).json({ error: 'User not found' });
        return;
    }

    const user = await User.findByIdAndUpdate(request.params.user_id, request.body, {
        returnDocument: 'after',
        runValidators: true,
    }).populate('borrowedBooks');

    if (!user) {
        response.status(404).json({ error: 'User not found' });
        return;
    }

    response.json(user);
}

async function deleteUser(request, response) {
    if (!isValidId(request.params.user_id)) {
        response.status(404).json({ error: 'User not found' });
        return;
    }

    const user = await User.findByIdAndDelete(request.params.user_id);

    if (!user) {
        response.status(404).json({ error: 'User not found' });
        return;
    }

    response.json(user);
}

module.exports = {
    getUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser,
};
