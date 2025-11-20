const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const listingRoutes = require("./routes/listingRoutes");
require("dotenv").config();

const app = express();

// MIDDLEWARE
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// VIEW ENGINE
app.set("view engine", "hbs");


// MONGO CONNECTION
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch(err => console.log("MongoDB Connection Error:", err));

// ROUTES
app.use("/", listingRoutes);

// SERVER START
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
