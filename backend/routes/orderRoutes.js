const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const authMiddleware = require("../middleware/authMiddleware");

// Place Order
router.post("/", authMiddleware, async (req, res) => {

    try {

        const { products, totalAmount } = req.body;

        const order = await Order.create({
            userEmail: req.user.email,
            products,
            totalAmount
        });

        res.status(201).json({
            message: "Order Placed Successfully",
            order
        });

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }

});

// Get logged-in user's orders
router.get("/", authMiddleware, async (req, res) => {

    try {

        const orders = await Order.find({
            userEmail: req.user.email
        }).sort({ createdAt: -1 });

        res.json(orders);

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }

});

module.exports = router;
