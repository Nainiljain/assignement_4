const express = require("express");
const router = express.Router();
const Listing = require("../models/listingModel");

// ---------------------------
// SHOW ALL LISTINGS
// ---------------------------
router.get("/", async (req, res) => {
    try {
        const listings = await Listing.find().lean();
        res.render("all", { listings });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});

// ---------------------------
// SHOW ONE LISTING BY ID
// ---------------------------
router.get("/listings/:id", async (req, res) => {
    try {
        const listing = await Listing.findOne({ id: req.params.id }).lean();
        if (!listing) return res.status(404).send("Listing not found");
        res.render("single", { listing });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});


// ---------------------------
// INSERT FORM PAGE
// ---------------------------
router.get("/insert", (req, res) => {
    res.render("insert");
});

// ---------------------------
// INSERT NEW LISTING
// ---------------------------
router.post("/insert", async (req, res) => {
    try {
        const newListing = new Listing(req.body);
        await newListing.save();
        res.redirect("/");
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});

// ---------------------------
// DELETE LISTING BY ID
// ---------------------------
router.get("/delete/:id", async (req, res) => {
    try {
        const deleted = await Listing.findOneAndDelete({ id: req.params.id });
        if (!deleted) return res.status(404).send("Listing not found");
        res.redirect("/");
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});

// ---------------------------
// UPDATE LISTING NAME + PRICE
// ---------------------------
// routes/listingRoutes.js
router.post("/update/:id", async (req, res) => {
    try {
        console.log("Update body:", req.body); // Debug

        const updated = await Listing.findOneAndUpdate(
            { id: req.params.id },
            req.body,          // Update all fields sent in the request
            { new: true, runValidators: true } // Validate against schema
        );

        if (!updated) {
            return res.status(404).send("Listing not found");
        }

        res.json(updated); // Send updated document as JSON for Thunder Client
    } catch (err) {
        console.error("Update error:", err); // Log exact error
        res.status(500).send("Server Error");
    }
});


module.exports = router;
