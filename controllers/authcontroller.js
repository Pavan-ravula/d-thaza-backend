const User = require("../models/User");
const generateOTP = require("../utils/generateOTP");


// SEND OTP
exports.sendOTP = async(req, res) => {
    try {
        const { name, mobile } = req.body;

        let user = await User.findOne({ mobile });

        if (!user) {
            user = new User({ name, mobile });
        }

        const otp = generateOTP();

        user.otp = otp;
        user.otpExpiry = new Date(Date.now() + 5 * 60 * 1000); // 5 min

        await user.save();

        console.log("OTP:", otp); // 🔥 Replace with SMS API later

        res.status(200).json({
            success: true,
            message: "OTP sent successfully"
        });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


// VERIFY OTP
exports.verifyOTP = async(req, res) => {
    try {
        const { mobile, otp } = req.body;

        const user = await User.findOne({ mobile });

        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        if (
            user.otp !== otp ||
            user.otpExpiry < Date.now()
        ) {
            return res.status(400).json({ message: "Invalid or expired OTP" });
        }

        // Clear OTP after success
        user.otp = null;
        user.otpExpiry = null;
        await user.save();

        res.status(200).json({
            success: true,
            message: "Login successful",
            user
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};