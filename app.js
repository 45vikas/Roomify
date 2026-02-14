const express = require("express");
const app = express();
const mongoose = require("mongoose");
const port = 8080;
const methodOverride = require("method-override"); // form only have get and post request so we have use method-override for PUT method
const path = require("path"); // path setting for ejs template
const ejsMate = require("ejs-mate");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views")); // path setting for views folder for ejs templates
app.use(express.urlencoded({ extended: true })); // Middleware to parse data from HTML form submissions
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate); // for multiple layout for ejs template
app.use(express.static(path.join(__dirname, "/public"))); // path setting for public (css , js file)
const ExpressError = require("./utils/ExpressError.js");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const flash = require("express-flash");
// requiring the router listing and review
const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");
// passport uses for authentication and authorization.
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");
// const dburl = process.env.ATLASDB_URL;
main()
    .then(() => {
        console.log("connection to db succesfull")
    }).catch(err => { console.log(err) });
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}


// session option
const sessionOptions = {
    secret: "mysupersecretcode",
    resave: false,
    saveUninitialized: true,
    cookie: { // manage the session like user login l,ogout
        expires: Date.now * 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true, // used for security purpose from scripting attack
    }
}
// use session using app.use
app.use(session(sessionOptions));
app.use(flash()); // use for flash message once than route
// passport using session to to save the login cradetial either usser open the same tab in diffrent tags 
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser()); // save user data inside the same session
passport.deserializeUser(User.deserializeUser()); // delete user data from the session

// create middleware to print the flash mesaage
app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});

// create route for demo user
// app.get("/demouser" , async(req,res)=>{
//     let fakeUser = new User({
//         email: "vikas@gmail.com",
//         username : "vikas"
//     });
//     let registerUser = await User.register(fakeUser , "heloo"); // it hash the passport , add salt to passport , and save the user into mongodb with the help of passport-local-mongoose plugin
//     res.send(registerUser);
// });


// app use to work all the lisitng request comes from 
app.use("/listings", listingRouter); // jha v /listings ayega vha hm listings routes ko use krenge
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);
// error handling for route not exixt using expresserror
app.use((req, res, next) => {
    next(new ExpressError(404, "page not found"));
});

// middleware to handle the error
app.use((err, req, res, next) => {
    // res.send("somethings went wrong");
    // using expressError
    let { statusCode = 500, message = "something went wrong" } = err;
    // res.status(statusCode).send(message);
    res.status(statusCode).render("error.ejs", { message });
});

// app.get("/", (req, res) => {
//     res.send("Hi , i am working");
// })

app.listen(port, () => {
    console.log(`app is listening on port number ${port}`);
});

// create POST route to add new listings
// wrapasync is a function for error handling


// test listing
// app.get("/testListing" ,  async(req , res)=>{
//     let sampleListing = new Listing({
//         title : "my new villas",
//         description : "near aims",
//         price : 1200,
//         image: "",
//         location : "gorakhpur",
//         country : "India",
//     });
//     await sampleListing.save();
//     console.log("sample was saved")
//     res.send("succesfull")
// });