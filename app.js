require("dotenv").config();

const express = require("express");
const cookieParser = require("cookie-parser");
const connectDB = require("./src/config/db");

const app = express();

connectDB();

app.use(express.json());
app.use(cookieParser());

// Routes 
app.use("/api/auth", require("./src/routes/authRoutes"));
app.use("/api/products", require("./src/routes/productRoutes"));
app.use("/api/categories", require("./src/routes/categoryRoutes"));

app.listen(3000, () => console.log("Server running on 3000"));