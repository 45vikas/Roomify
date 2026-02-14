const Listing = require("./models/listing");
const Review = require("./models/review.js")
const { findById } = require("./models/review");
const ExpressError = require("./utils/ExpressError.js")
const { listingSchema, reviewSchema } = require("./schema.js");


module.exports.isLoggedIn = (req, res, next) => {
    console.log(req.user); // check wheather user is loggin or not
    // console.log(req.path , ".." , req.originalUrl); // parameter inside req body of middleware it store the host and cookies
    if (!req.isAuthenticated()) {
        // redirect session stored inside this 
        req.session.redirectUrl = req.originalUrl; // stored original url inside it session

        req.flash("error", "you must be logged in to create listings");
        return res.redirect("/login");
    }
    next();
};

// passport automatically delete the redirecturl beacuse it authenticat the url using passport
// so create a local variable that available in all other route 
module.exports.saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}


// creating a middleware that makes routes authorization process.
// isOwner is middleware that verify the listings owner and make it protect from othet unothorized login.
module.exports.isOwner = async (req, res, next) => {
    let { id } = req.params;
    let listing = await Listing(findById(id));
    if (!listing.owner.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the owner of this listings");
        return res.redirect(`/listings/${id}`);
    }
    next();
}

// validate schema at server side language --> it passes as a middleware
module.exports.validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body); // it validate all the schema at server side defing at schema.js
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg); // joi throw error
    } else {
        next();
    }
}

// validateReview at server side -> it act as middleware to at server side to protect wrong review
module.exports.validateReview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body); // it validate all the schema at server side defing at schema.js
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg); // joi throw error
    } else {
        next();
    }
}
// review author delete there own review not other review.
module.exports.isReviewAuthor = async (req, res, next) => {
    let { id, reviewId } = req.params;
    let review = await Review.findById(reviewId);
    if (!review.author.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the owner of this listings");
        return res.redirect(`/listings/${id}`);
    }
    next();
}





