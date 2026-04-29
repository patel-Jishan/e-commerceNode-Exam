const Product = require("../models/Product");

exports.create = async (req, res) => {
  const product = await Product.create({
    ...req.body,
    user: req.user.id
  });
  res.json(product);
};

exports.getAll = async (req, res) => {
  const products = await Product.find().populate("category");
  res.json(products);
};

exports.myProducts = async (req, res) => {
  const products = await Product.find({ user: req.user.id });
  res.json(products);
};