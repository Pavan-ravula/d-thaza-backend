const mongoose = require("mongoose");
const itemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    image: {
        type: String,
        required: true

    },
    price: {
        type: Number,
        required: true

    },
    quantity: {
        type: String,
        required: true,

    },
    category: {
        type: String,
        required: true,
        enum: ["fish", "prawn", "crab", "dry-prawn", "dry-fish", "country-eggs"]
    }

}, { timestamps: true });
module.exports = mongoose.model("Item", itemSchema);