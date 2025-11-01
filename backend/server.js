import express from "express";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";

dotenv.config();
const app = express();

app.get("/", (req, res) => {
  res.send("hello backend");
});

let PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  connectDB();
  console.log(`server started at port http://localhost:${PORT}`);
});
