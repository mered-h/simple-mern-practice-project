import express from "express";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";

import Product from "./models/product.model.js";

dotenv.config();
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("hello backend");
});

app.post("/api/products", async (req, res) => {
  const product = req.body;

  if (!product.name || !product.price || !product.image) {
    return res
      .status(400)
      .json({ sucess: false, message: "Please provide all fields" });
  }

  const newProduct = new Product(product);

  try {
    await newProduct.save();
    return res.status(201).json({ sucess: true, data: newProduct });
  } catch (error) {
    console.log("error when creating a product: ", error.message);
    return res.status(500).json({ sucess: false, message: "server error" });
  }
});

let PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  connectDB();
  console.log(`server started at port http://localhost:${PORT}`);
});
