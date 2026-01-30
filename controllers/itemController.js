// import item from "../models/item.js";
const Item = require("../models/item");
const createItem = async(req, res) => {
    try {
        const item = await Item.create(req.body);
        res.status(201).json({ message: "item created successfully", item: item });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
const getItems = async(req, res) => {
    try {
        const { category } = req.query;
        const filter = category ? { category } : {};
        const items = await Item.find(filter);
        res.status(200).json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
module.exports = { createItem, getItems };