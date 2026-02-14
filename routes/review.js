const express = require("express");
const router = express.Router({ mergeParams: true }); // parent id sent to the child review.js from app.js
const wrapAsync = require("../utils/wrapAsync.js"); // error handling method
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const { validateReview, isLoggedIn, isReviewAuthor } = require("../middleware.js");
const reviewController = require("../controllers/reviews.js");



// creating route that handle the reviews and store inside db--> post routes
router.post("/", validateReview, isLoggedIn, wrapAsync(reviewController.createReview));

// delete route --> to delete the review added manually.
router.delete("/:reviewId", isLoggedIn, isReviewAuthor, wrapAsync(reviewController.destroyReview));

module.exports = router;