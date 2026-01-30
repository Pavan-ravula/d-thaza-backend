const express = require("express")
const dotenv = require("dotenv")
const cors = require("cors")
const connectdb = require("./configure/db")
const authroutes = require("./routes/authroutes");
const protect = require("./middlewares/authmiddleware")
const itemRoutes = require("./routes/itemRoutes.js");
const mongoose = require("mongoose");
const paymentRoutes = require("./routes/payment");
const addressRoutes = require("./routes/addressRoutes");

dotenv.config();
connectdb();

const app = express()


//middlewares
app.use(cors());
app.use(express.json());
app.use("/api/auth", authroutes);
app.use("/api/items", itemRoutes);
app.use("/images", express.static("public/images"));
app.use("/api/payment", paymentRoutes);
app.use("/api", addressRoutes);
// test routes
app.get("/", (req, res) => {
    res.send("api is running");
})
app.get("api/profile", protect, (req, res) => {
    res.json({ message: "protected routes", user: req.user });
});
const PORT = process.env.PORT || 5300;
app.listen(PORT, () => {
    console.log(`server started at ${PORT}`)
})