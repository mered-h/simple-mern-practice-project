import express from "express";
import mongoose from "mongoose";

import Product from "../models/product.model.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const allProducts = await Product.find();
    res.status(200).json({ sucess: true, data: allProducts });
  } catch (error) {
    console.log("Error while fetching products: ", error.message);
    res.status(500).json({ sucess: false, message: "server error" });
  }
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res
      .status(404)
      .json({ sucess: false, message: "product not found" });
  }

  try {
    const product = await Product.findById(req.params.id);
    res.status(200).json({ sucess: true, data: product });
  } catch (error) {
    console.log("Error while fetching a product: ", error.message);
    res.status(404).json({ sucess: false, message: "product not found" });
  }
});

router.post("/", async (req, res) => {
  const product = req.body;

  if (!product.name || !product.price || !product.image) {
    return res
      .status(400)
      .json({ sucess: false, message: "Please provide all fields" });
  }

  const newProduct = new Product(product);

  try {
    await newProduct.save();
    res.status(201).json({ sucess: true, data: newProduct });
  } catch (error) {
    console.log("error when creating a product: ", error.message);
    res.status(500).json({ sucess: false, message: "server error" });
  }
});

router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const product = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res
      .status(404)
      .json({ sucess: false, message: "product not found" });
  }

  if (!product.name || !product.price || !product.image) {
    return res
      .status(400)
      .json({ sucess: false, message: "Please provide all fields" });
  }

  try {
    const updatedProduct = await Product.findByIdAndUpdate(id, product, {
      new: true,
    });
    res.status(200).json({ sucess: true, data: updatedProduct });
  } catch (error) {
    console.log("Error when updating a product: ", error.message);
    res.status(500).json({ sucess: false, message: "server error" });
  }
});

router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res
      .status(404)
      .json({ sucess: false, message: "product not found" });
  }

  try {
    await Product.findByIdAndDelete(id);
    res.status(200).json({ sucess: true, message: "Product deleted" });
  } catch (error) {
    console.log("Error when deleting a product");
    res.status(500).json({ sucess: false, message: "server error" });
  }
});

export default router;
