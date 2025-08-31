const mongoose = require('mongoose');

const reviewSchema = mongoose.Schema(
    {
        comment: {
            type: String,
            required: [true, 'Comment is required'],
        },
        rating: {
            type: Number,
            required: true,
            min: 1,
            max: 5,
        },
        movieId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Movie',
            required: true,
        }
    },
    {
        timestamps: true,
    }
);

const Review = mongoose.model('Review', reviewSchema);

module.exports = Review;