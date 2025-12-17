const express = require("express");
const router = express.Router();
const Listing = require("../models/listing");
const ExpressError = require("../ExpressError.js");
const wrapAsync = require("../utils/wrapAsync.js");
const { listingSchema, reviewSchema } = require("../schema.js");
const validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);

  console.log("the error is", error);
  if (error) {
    throw new ExpressError(400, error);
  } else {
    next();
  }
};

router.get( 
  "/",
  wrapAsync(async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
  })
);
router.get("/new", (req, res) => {
  res.render("listings/new.ejs");
});
router.get(
  "/:id",
  wrapAsync(async (req, res) => {
    let id = req.params.id;
    const listing = await Listing.findById(id).populate("reviews");

    res.render("listings/show.ejs", { listing });
  })
);

router.post(
  "/",
  validateListing,
  wrapAsync(async (req, res) => {
    const newListing = new Listing(req.body.listing);

    await newListing.save();

    res.redirect("/listings");
  })
);

router.get(
  "/:id/edit",
  wrapAsync(async (req, res) => {
    let id = req.params.id;
    const listing = await Listing.findById(id);
    console.log(listing._id);

    res.render("listings/edit.ejs", { listing });
  })
);

router.put(
  "/:id",
  validateListing,
  wrapAsync(async (req, res) => {
    let id = req.params.id;
    const newListing = req.body.listing;
    newListing.price = parseFloat(newListing.price);
    await Listing.findByIdAndUpdate(id, { ...req.body.listing });

    res.redirect("listings/show.ejs");
  })
);

router.delete(
  "/:id",
  wrapAsync(async (req, res) => {
    let id = req.params.id;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
  })
);

module.exports = router;
