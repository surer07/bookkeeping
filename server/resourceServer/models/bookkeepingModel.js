const mongoose = require('mongoose');

const bookkeepingSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true // This links the entry to a specific user
    },
    description: String,
    amount: Number,
    type: { type: String, enum: ['income', 'expense'] },
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Bookkeeping', bookkeepingSchema);