const mongoose = require("mongoose");
const review = require("./review");
const { ref } = require("joi");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    // image: {
    //     type: String,
    //     default : "https://plus.unsplash.com/premium_photo-1755706181079-f45e7e0177af?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    //     set: (v) => v === "" ? "https://plus.unsplash.com/premium_photo-1755706181079-f45e7e0177af?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" : v,
    //     // v -> link of the image
    // },
    image: {
        filename: {
            type: String,
            default: "listingimage"
        },
        url: {
            type: String,
            default: "https://plus.unsplash.com/premium_photo-1755706181079-f45e7e0177af..."
        }
    },

    price: {
        type: Number,
        default: 0,

    },
    location: {
        type: String

    },
    country: {
        type: String
    },
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref : "Review", // referece schema of reviewSchema of Review model
        }
    ],
    owner : {
        type : Schema.Types.ObjectId,
        ref : "User"
    }
});


// middleware that handle the delete if i delete the listings than all the listings object revire is also delted

listingSchema.post("findOneAndDelete", async(listing)=>{
    if(listing){
        await review.deleteMany({_id: {$in: listing.reviews}});
    }
})


// inside "listing" -> class like model to perform crud operation
const Listing = mongoose.model("Listing", listingSchema); // Listings : -name of the model.Mongoose will automatically create a collection with the plural, lowercase form → "listings".
module.exports = Listing;







