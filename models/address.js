const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },

    houseNo: String,
    street: String,
    city: String,
    district: String,
    state: String,
    pin: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Address", addressSchema);
