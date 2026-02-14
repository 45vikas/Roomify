const Listing = require("../models/listing")
const review = require("../models/review.js");
// const User = require("./models/user");

//  rendering all listings on ui
module.exports.index = async (req, res) => {
    const allListings = await Listing.find({}); // it return the list of the listings data and passes this data into ejs template to show on the ui
    res.render("listings/index.ejs", { allListings });
};
// rendering new ejs template for new listings
module.exports.renderNewForm = (req, res) => {
    //console.log(req.user); req store the info of user and its help in authentication purpose.

    res.render("Listings/new.ejs");
};

// show thee newly and stored qr
module.exports.showListing = async (req, res) => {
    let { id } = req.params; // extract id from the request body of anchor tag "/listings/<%= listing.id%>
    const listing = await Listing.findById(id).populate({
        path: "reviews", populate: {
            path: "author",
        }
    }).populate("owner");
    if (!listing) {
        req.flash("error", "listings not exit");
        return res.redirect("/listings")
    }
    console.log(listing);
    res.render("listings/show.ejs", { listing });
};

module.exports.createListing =async (req, res, next) => {
    // let {title , description , image , price , location , country} = req.body; another way to make name as object
    // let listing = req.body.listing; // return js object and directle push insdie the db
    // if (!req.body.listing) {
    //     throw new ExpressError(400, "Send valid data for listings");
    // }
    const newListing = new Listing(req.body.listing);
    if (!newListing.image.url) {
        newListing.image.url = "https://plus.unsplash.com/premium_photo-1755706181079-f45e7e0177af?q=80&w=687&auto=format&fit=crop";
    }
    // store the current user name with listing with passport stored req.user._id;
    newListing.owner = req.user._id;
    await newListing.save(); // save insdie mongo db
    req.flash("success", "new listings created");
    res.redirect("/listings");
};

module.exports.renderEditForm =async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "listings not exit");
        return res.redirect("/listings")
    }
    res.render("listings/edit.ejs", { listing });
};

// update listings
module.exports.updateListing = async (req, res) => {
    // if (!req.body.listing) {
    //     throw new ExpressError(400, "Send a valid data for listings")
    // }
    let { id } = req.params;
    await Listing.findByIdAndUpdate(id, { ...req.body.listing }); // ...req.body.listing-> are js obj have all the value of obj like title , description country location price etc and passes updated value inside the mongo db
    // // Update all fields
    // Object.assign(listing, req.body.listing);

    // // If no new image provided, keep old one
    // if (!req.body.listing.image || !req.body.listing.image.url) {
    //     // Do nothing — keep existing image
    // } else {
    //     listing.image.url = req.body.listing.image.url;
    // }

    // await listing.save();
    req.flash("success", "Listings Updated");
    res.redirect(`/listings/${id}`);
}

// DELETE LISTINGS
module.exports.destroyListing =async (req, res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success", "Listings deleted")
    res.redirect("/listings");
}
