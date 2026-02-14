const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js"); // error handling method
// multer
const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })
// const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const review = require("../models/review.js");
// reuire controllers
const listingsController = require("../controllers/listings.js");

// impleenting router.route
router
    .route("/")
    .get(wrapAsync(listingsController.index))
    .post(isLoggedIn, validateListing, wrapAsync(listingsController.createListing));
    // .post(upload.single('listing[image]') ,(req,res)=>{
    //     res.send(req.file);
    // })

// creating new route to add new routes
router.get("/new", isLoggedIn, listingsController.renderNewForm);

router.route("/:id")
    .get(wrapAsync(listingsController.showListing))
    .put(isLoggedIn, isOwner, validateListing, wrapAsync(listingsController.updateListing))
    .delete(isLoggedIn, isOwner, wrapAsync(listingsController.destroyListing));

// index route for listings
// router.get("/", wrapAsync(listingsController.index));



// show routes -> find listings with id and show data at show.ejs on ui
// router.get("/:id", wrapAsync(listingsController.showListing));

// create new listings.
// router.post("/", isLoggedIn, validateListing, wrapAsync(listingsController.createListing));



// edit route of listings 
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingsController.renderEditForm));

// update route when edit form subbmit to update inside the mongo db
// router.put("/:id", isLoggedIn, isOwner, validateListing, wrapAsync(listingsController.updateListing));

// DELETE route 
// router.delete("/:id", isLoggedIn, isOwner, wrapAsync(listingsController.destroyListing));

module.exports = router;

