const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    userEmail: {
        type: String,
        required: true
    },

    products: {
        type: Array,
        required: true
    },

    totalAmount: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        default: "Placed"
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Order", orderSchema);