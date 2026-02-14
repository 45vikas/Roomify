const Review = require("../models/review.js");
const Listing = require("../models/listing.js");

module.exports.createReview = async (req, res) => {
    let listing = await Listing.findById(req.params.id); // finding id from request body;
    let newReview = new Review(req.body.review); // review[rating] and review[comment]
    newReview.author = req.user._id;
    console.log(newReview);
    listing.reviews.push(newReview); // push inside the listings js schema

    await newReview.save();
    await listing.save();
    req.flash("success", "New Review Created");
    console.log("new review saved");
    // res.send("new review saved");
    res.redirect(`/listings/${listing._id}`);
};

// delete route

module.exports.destroyReview = async (req, res) => {
    let { id, reviewId } = req.params;
    // also delete the instance of the array which matches specified conditions using $pull operator
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } }); // delete the specified id from the review array
    await Review.findByIdAndDelete(reviewId);
    req.flash("success", "Review deleted");
    res.redirect(`/listings/${id}`);
}
