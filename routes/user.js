const express = require("express");
const router = express.Router();
const User = require("../models/user.js"); // requiring user models
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
// .. go up one folder (to project/) eg mjaor-project , // Then go into models/, then open user.js.
const userController = require("../controllers/users.js");

// using router.route to send request on common route
router.route("/signup")
    .get(userController.renderSignupForm)
    .post(wrapAsync(userController.signup));

router.route("/login")
    .get(userController.renderLoginForm)
    .post(saveRedirectUrl, passport.authenticate("local", { failureRedirect: "/login", failureFlash: true }), userController.login);

// logout users
router.get("/logout", userController.logout);

// signin and signup form for user
// router.get("/signup",userController.renderSignupForm);

// signup route
// router.post("/signup", wrapAsync(userController.signup));

// login user routes
// router.get("/login", userController.renderLoginForm);

// post route that authenticate wheather user is exit or not
// router.post("/login", saveRedirectUrl, passport.authenticate("local", { failureRedirect: "/login", failureFlash: true }), userController.login);



module.exports = router;