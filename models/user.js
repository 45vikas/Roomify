// const { types, string, required } = require("joi");
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose").default; // automatically define the hash and salt inside the databse


const userSchema = new Schema({
    email: {
        type: String,
        required: true,
    }
});

userSchema.plugin(passportLocalMongoose); // automatically add salt hasing and username
// User with the help pf authenticate , authorization , setpassword , change password , new password ,many method it add on
module.exports = mongoose.model('User' , userSchema);