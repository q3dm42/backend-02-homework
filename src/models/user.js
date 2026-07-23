const mongoose = require('mongoose');

function transformDocument(document, result) {
    result.id = result._id.toString();
    delete result._id;
    delete result.__v;
    return result;
}

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: 2,
        maxlength: 20,
        trim: true,
    },
    surname: {
        type: String,
        required: true,
        minlength: 2,
        maxlength: 20,
        trim: true,
    },
    username: {
        type: String,
        required: true,
        minlength: 5,
        trim: true,
        unique: true,
    },
    borrowedBooks: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Book',
    }],
}, {
    timestamps: true,
    toJSON: { transform: transformDocument },
});

module.exports = mongoose.model('User', userSchema);
