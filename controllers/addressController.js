const Address = require("../models/address");

exports.saveAddress = async (req, res) => {
  try {
    const address = new Address(req.body);
    await address.save();

    res.status(201).json({
      success: true,
      message: "Address saved successfully",
      data: address,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to save address",
      error: error.message,
    });
  }
};
