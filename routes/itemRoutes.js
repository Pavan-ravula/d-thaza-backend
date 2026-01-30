const express = require("express");
const { createItem, getItems } = require("../controllers/itemController.js");
const router = express.Router();
router.post("/", createItem);
router.get("/", getItems);
module.exports = router;