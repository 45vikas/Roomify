const User = require("../models/user");
// reder sign up form for user
module.exports.renderSignupForm = (req, res) => { // get the user information from the form
    res.render("users/signup.ejs");
}

// signup user
module.exports.signup =async (req, res) => {
    try {
        let { username, email, password } = req.body; // extracting from the form req body
        const newUser = new User({ email, username });
        const registerUser = await User.register(newUser, password); // add hashes , salt , inside password and stored insdie the database
        console.log(registerUser);
        // automsticslly signin when user sign up or register.
        req.login(registerUser, (err) => {
            if (err) {
                return next(err);
            }
            req.flash("success", "Welcome to Wanderlust");
            res.redirect("/listings");
        });

    } catch (e) {
        req.flash("error", e.message);
        res.redirect("/signup")
    }
}

// render login  form
module.exports.renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
}

// login user
module.exports.login = async (req, res) => {
    req.flash("success", "Welcome back to wanderlust!");
    let redirectUrl = res.locals.redirectUrl || "/listings"
    // res.redirect("listings"); redirect page where user send the req .
    res.redirect(redirectUrl);
}

// logout
module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        req.flash("success", "you are logged out");
        res.redirect("/listings");
    })
};


