const express = require("express");
const router = express.Router();
const razorpay = require("../configure/razorpay");
const crypto = require("crypto");

// CREATE ORDER
router.post("/create-order", async(req, res) => {
    console.log("BODY:", req.body);
    try {
        const { amount } = req.body;

        if (!amount) {
            return res.status(400).json({ message: "Amount required" });
        }

        const options = {
            amount: amount * 100, // convert ₹ to paise
            currency: "INR",
            receipt: "rcpt_" + Date.now()
        };

        const order = await razorpay.orders.create(options);

        res.status(200).json(order);
    } catch (error) {
        console.error("RAZORPAY ERROR:", error);
        res.status(500).json({ error: error.message });
    }
});
// verify payment
router.post("/verify-payment", (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        } = req.body;

        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
            return res.status(400).json({ error: "Missing payment details" });
        }

        const body = razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_SECRET)
            .update(body)
            .digest("hex");

        if (expectedSignature === razorpay_signature) {
            // ✅ PAYMENT VERIFIED
            res.json({ success: true, message: "Payment verified" });
        } else {
            // ❌ PAYMENT FAILED
            res.status(400).json({ success: false, message: "Invalid signature" });
        }

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;