const mongoose = require('mongoose');

function transformDocument(document, result) {
    result.id = result._id.toString();
    delete result._id;
    delete result.__v;
    return result;
}

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minlength: 2,
        maxlength: 20,
        trim: true,
    },
    author: {
        type: String,
        required: true,
        minlength: 2,
        maxlength: 20,
        trim: true,
    },
    year: {
        type: Number,
        required: true,
    },
}, {
    timestamps: true,
    toJSON: { transform: transformDocument },
});

module.exports = mongoose.model('Book', bookSchema);
