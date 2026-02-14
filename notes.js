// 1-> npm init ->package.json
// 2-> npm i express
// 3-> npm i mongoose
// 4-> npm i ejs











// form connection databases -> and created model for our databases

// models : listining created a card like structure place  (apartement , flat , houses , villas , hotel)
// .title
// description
// image -> default value set using set function with v(link for url)
// .price
// location
// country

// now after entering sample data inside the db so we perform crud operation in databases;
// creating multiple api
// step 1 ->  create index route of get request [GET /LISTINGS] -> ALL LISTIING LIST ME LANA.
// step 2 -> create show route for specific listings  [GET /listings/:id] on the basic of id we open specific task as api request
// step 3 -> new and create route 
// GET -> /listings/new -> open form -> when form submitted it send POST  request on route /listings
// strp 4 => UPDATE : edit and route\<ul>
                //     <%for(let listing of allListings){ %>
                //         <li>
                //             <a href="/listings/<%= listing.id%>">
                //                 <%=listing.title %>
                //             </a>

                //         </li>
                //         <%}%>
                // </ul>
//  edit the route to changes in the exiting data
// route -> GET /listings/:id/edit --> edit form
//  route -> PUT /listings/:id ( when edit form submitted the put request send to update in the databases ) 
// step 5 -> delete route --> request on delete route at routes )/listings/:id 



// impoetant notes
// 1-> tolocaleStrings -> It formats numbers or dates into a human-readable, locale-sensitive string
// 2-> install ejs mate for multiple pagess styleing
// it help to create multiple layout


// AFTER INSTALLATION --> npm i ejsMate
// create folder inside views(layouts ->create ejs file(boilerplate.ejs))--> then start
//listing is valriable that store Listing id and all details -->
// --> using bootsrap for creating nav bar 
// using font awesome for font with cdn link
// 


// FORM VALIDATION :-> when we enter data in the form . the browser and/or the server will check to see data is in the correct formate and within the constraints set by the application.
// there are two type of validation
// 1-> client -> front data send to backend
// 2-> server -> db(schema) -> handle data in correct form
// using bootstap
// add class needs-validaton and constraints novalidate
// than add js for validation working

// now we do server side error handling
// 1-> using wrapAsync
// 2-> than after we use custom error of express.js


// ERROR SHOEN WITH EJS TEMPLATE IN GOOD WAY WITH UI



// SCHEMA VALIDATIONS --> OF MONGO-DB
// validations on every individuals field
 // if(!newListing.title){
    //     throw new ExpressError(400 , "title is missing");
    // }
    // if(!newListing.location){
    //     throw new ExpressError(400 , "location is missing");
    // }
    // if(!newListing.description){
    //     throw new ExpressError(400 , "decription  is missing");
    // }
    // while throwing error manually just install npm  tool joi
    // object schema validations
    //  joi --- server side validation schema




// CREATING NEW MODELS FOR REVIEWS
// --> creting schema on listings of js and then create form to store the review of each listings

// 2-> submitting the form -- > post /listings/:id/reviews
// id define which post send the reviews -> it is multiple revies created for one post


// validations for reviews
// client side validation for using bootstrap
// send wrong request using hooptchcotch so use joi as a server side validation
// server side validation using joi



// how to reder the review to ui from the databases
// --> review listing on display on show.ejs

// delete the review
// --> mongo $pull operator
// --> $pull --> the operator removes from an existing array all instance of a value or values that match a specified conditions.

// middleware for listing delete




// STRUCTURING THE CODE USING EXPRESS ROUTER
// -> express router are a way ti organise application such that our primary app.js file does not become bloated
// read the structure classromm cide

// app.use("/listings/:id/reviews") --> id not passes upto reviews.js so use merge parmas as true
// router = express.Router({mergeParams : true});




// web cookies 
// Imagine you log in to a website.
// Without cookies, when you go to another page, the site would forget who you are.
// Cookies are small pieces of data stored in the user’s browser by a website.
// They help the server “remember” the user between requests — since HTTP itself is stateless.

// cookies --> it will be sessions management , persolization , tracking , 

// cookies rember the pages that visited by the user and track the pesonalzation
// coolies yaad rkta hai ki app kause web pages ko visit krr rhe hai


// how cookies can parse and read?
//---> By default, Express doesn’t automatically read or parse cookies from the incoming HTTP requests.
// -->That’s because cookies are just small pieces of text data sent in the HTTP header — specifically in:
// -->Express focuses mainly on handling routes and responses, not on parsing raw headers.
// So, unless you explicitly tell Express how to read cookies, it won’t know how to extract that name=value pair.

// soo install cookies parser and use --> cookie also addded manually.

// tempering :- changed the value od cookies by the user
// SIGNED COOKIES 
// A signed cookie is just like a normal cookie — but protected from tampering.
// It has a cryptographic signature added to ensure no one changes its value in the browser.

// Ṭwo step for signed cookies
// 1-> send signed cookies
// 2-> verify signed cookies
// if signed cookies have some changes than from req.cookies it give a empty string


// NEW TOPIC --> STATE


// session -> interation of client and server at one time to store the user data at server side to keep user logged in or store temporary info like shopping card and user Id

// STATE :- In web apps, state means data that remembers something about a user or a request. 
//But HTTP is stateless — it doesn’t remember anything between page loads.
// That means if you refresh the page, the server forgets who you are unless we store the state somewhere.

//Express by itself doesn’t remember users —
// so we use tools to add state:

// Session → stores data on the server (like user login info).

// Example: “User Vikas is logged in.”

// Cookies → store small data in the browser.

// Example: “Dark mode = true”

// STATEFUL PROTOCAL:-A stateful protocol is one that remembers previous interactions with the same client.
// It keeps a “state” — meaning it knows what happened before. ex. ftp and tcp

// STATELESS PROTOCAL :- Stateless → forgets everything after each request.  http is a stateless protoacal

// TOpic :-> express sessions
// an attempt to make our sessiom stateful
// session :- iteration between client and server at a time is session.
// express session provide a user to sessionId that help to recognise the acitivity of the user


// server send only sessionId to client not all related data stored inside the server
// at client side the sessionId stored inside the browser in the form of cookies.
// cookies help to recognise the past infoo of the website
// session remember the the data if user switch one pages to another pages.
// session information stored inside the temperary storage.

// important point about express session
// at server side all the info of user is stored in a temporary memory
// server send only sessionId to the client as cookies because cookies have less memory to store the data
// --> cookies not not secure to store the hidden data 
// notes npm package --> express-session (all about )
// once connection form then automatically it created session id for all incoming request of a user route that help t0 store data at sever side.
// and manage cokkies at user side  
// connect.sid	s%3A6tKXr33IAmUs0R like this
// same tab open in diffrent tag than express-session porovide same session is id for tab


// important term
// 1-> reseve : false ----> means Don’t save the session back to the store if nothing has changed during the request.
// why?
// If you set this to true, it will re-save the session on every request — even if it wasn’t modified.
// That creates unnecessary load on the session store (like MongoDB or Redis).

// 2. saveUninitialized: true
// Save new sessions to the store even if they haven’t been modified or used yet.
// 🧠 Example:
// When a user visits your site, a new session is created but nothing is stored in it yet.
// If saveUninitialized is:

// true → the empty session is still saved in the store.

// false → the session is not saved until something is added (like req.session.user = ...).

// imp --> at development level express-session store the temparory variable but at production level storage of session is another way

// DATA STORE AT SERVER SIDE USING EXPRESS SESSIONS

// route remember the variable inside muotiple route that help to use in diffrent route.
// notes :- req.session store usefull information insde the same session that use in varius route



// new topic :-  connect-flash --> it uses a middleware
// It stores messages in the session, displays them once (on the next request), and then removes them. once page refresh.
// Useful for:
// Showing success messages after redirect
// Displaying validation errors
// Flashing login/logout notifications
// using flash created many and no need to pass explicitly inside the ejs template to show the message.
// all the req value inside the name paramerter that passes initially inside the ejs templates.
    // req.flash("success" ,"user register succesfull"); it store key and message and access through req.flash using key of the flash
    // res.render("page.ejs" , {name : req.session.name , msg : req.flash("success") });




// cookie 
// ḥttpOnly : true -->If someone tries to read your cookie using document.cookie in the browser console —
// they won’t be able to see it if httpOnly is set to true.




// now using conenct-flash inside app.js
// when user create listings than a flash comes with message that new listings created
// STEP TO USE CONNECT FLASH
// --> npm install connect-flash.
// use flash upper than routes
// req.flash("key" , "value");
// now create a middleware and print the res local value inside the middleware.




// NEW CONCEPT --- security related

// Authentication and authorization

// ----> AUTHENTICATION =Authentication means verifying who the user is — basically, checking if someone is really who they claim to be before giving access. login/logout
// ----> AUTHORIZATION = authorization is the process of verifying what specific applicatons , files , and data a user has access t0 allow.
// Simple Example:

// Authentication → “Who are you?”
// 👉 Example: Logging in with username and password.

// Authorization → “What are you allowed to do?”
// 👉 Example:
// A normal user can view listings.
// An admin can add, edit, or delete listings.

// important concept
//       HASHING
// 1--> storing password - we never store the password as it is . we store their hashed form.
// hashed form :-Hashing means converting real data (like a password) into a fixed-length string of random-looking characters using a mathematical function.
// This process is one-way — you cannot get the original data back from the hash.

// mypassword123--->>HASHED FUNCTION ---->>$2b$10$X9z2AdfRh78/kM3BfK4K1O45blP1DsH.tF2H6KStbqf5VvRjW1Ae2
// once user registered themselve at the particular website
// than password stored in the form of random hashed function inside the database
// than once user want to login than it login with there password and password again pass with hash function and it genrate same string for password and matched with inside the database.


// CHARETERSTIC FOR HASHING
// 1-> for every input there is a fixed output
// 2-> they are one way functions we cant get input from output
// 3-> for a diffrent input , there is a diffrent output but of same length.
// 4-> small changes in input should brings large changes in output.


// example of hashing algorthm --> SHA256 , MD5 , CRC , BCRYPT
   


//         SALTING
// It make more secure the password which we stored inside the database
// password salting is a techniquie to protct passwords stored in databases by adding a strings of 32 or more chanracter and then hashing them.
// reverselookup test for hacker 

// PASSPORT MIDDLEWARE // WEB LINK - passportjs.org
// Passport.js is a Node.js authentication middleware used with Express.
// It helps you easily handle user login, signup, and authentication using:

// Username & password
// Google, Facebook, GitHub, etc. (OAuth)
// JWT (JSON Web Token)
// Or even custom strategies
// It’s flexible, secure, and integrates with Express in just a few lines.



// install depencies to use passport
// npm i passport   ---->Passport is Express-compatible authentication middleware for Node.js.
// npm i passport-locals---->
// npm i passport-local-mongoose--> it add by default hasg and salt fiels and username to the value

// CONFIGUREING STRATEGY 
// In authentication, a strategy defines how users are verified —
// for example, using:
// username & password → Local Strategy
// Google account → Google OAuth Strategy
// JWT token → JWT Strategy

// 1-> pasport.initialize()
// passport.initialize() is middleware that initializes Passport in your Express app.
// It basically “turns on” Passport so that it can:
// look for login requests,
// use strategies (like Local, Google, JWT, etc.),
// and handle authentication logic.


// // 2. passport.session()
// This line is middleware that allows Passport to maintain persistent login sessions.
// In short:
// It keeps users logged in even after page refresh or multiple requests.
// Without it, users would have to log in again on every page load.

// 3. passport.use(new LocalStrategy(User.authenticate()))
// LocalStrategy is provided by the passport-local library.
// It tells Passport how to authenticate users using a username and password stored locally (in your MongoDB database), instead of Google, GitHub, etc.

// The User model uses the passport-local-mongoose plugin.
// That plugin automatically adds helpful methods to your schema like:
// authenticate() – for verifying username & password.
// serializeUser() and deserializeUser() – for managing session data. either session delete data or it store data inside the session
// setPassword(), changePassword(), etc

// User.register(fakeUser, "heloo")

// This is a special method added by the passport-local-mongoose plugin.
// It does 3 important things automatically:
// Hashes the password "heloo" using a secure algorithm (bcrypt).
// Adds salt to strengthen the hash (protects against rainbow table attacks).
// Saves the user into MongoDB with the hashed password, not the plain one.

// pbkfd2
// It’s a cryptographic hashing algorithm designed to make password storage secure and slow (so attackers can’t easily crack it).

// SIGNUP USER
// There are two route 
// 1. GET / signup ---> get request for signup form
// 2. POST /signup ---> save the informtion of user inside mongodb


// login user aithentication 
// there are two routes 
// GET /login ---> form where user enter email and password.
// POST / LOGIN -- >  authenticate the user where user already register or not

// passport.authenticate()
// passport.authenticate("local", { failureRedirect: "/login", failureFlash: true });
// Part	Meaning
// passport.authenticate()	Middleware that checks if user credentials are correct.
// "local"	The strategy (here: username + password).
// { failureRedirect: "/login" }	If login fails, send user back to the login page.
// { failureFlash: true }	Show flash message like “Invalid username or password”.
// “Use Passport to check (authenticate) the user’s login credentials using the local strategy (username + password).
// If login fails → redirect to /login and show an error message.”


// connecting login route
// how tp checks if user is logged in ? req.isauthenticated() // passport method

// logout route that log out the users
// Vikas yadav password vikas



// after login user we use to remove the login and only one option is on remaing
// passport.js save the user authentication 

// from middleware request body . 
// req.path = it store the path of current route
// req.originURl =  it store the original request url.    // /new .. /listings/new it return like exact valur the path and originalurl exist.
// originalurl are the url that redirect to the original rote path that after login that it return to the original route


// AUTHORIZATION 
// Listings owner :- listings can be deleted and edit with authorization.
// we add the owner 

//  --> setting authorization for review.
// using review id 


// ADDITIONAL FEATURE TO ADD INSIDE THE PEOJECT.
// MVC = is a implemeting design pattern for listings.


// using multer package to add multiple type of data inside the mongo db
// Multer is a node.js middleware for handling multipart/form-data, which is primarily used for uploading files. It is written on top of busboy for maximum efficiency.


// encypt = multitype

// cloud setup
// to store the data at the cloud
// cloudinary -> it give the free services to store data at cloud at project level of data
// .env file --. that store the important creditianl like api key cloud name and api secreate
// --> to store environment variable that not show to another people
// npm i dotenv


// STORE FILE
// multer store cloudinary
// npm i cloudanary multer-storage-cloudinary
// after multer level 59 classes 


// now started with map iniside all listings so use mapbox free api.


// geocoding
// Geocoding means:
// 👉 Converting an address → latitude & longitude
// 👉 Or latitude & longitude → address (reverse geocoding)

// location converted into the longitiude and latitude .usinf google api and many more api available.
// software development kit
// github.com/maobox/mapbox-sdk-js.


// deplyoment
// mongo
// MongoDB Atlas is a cloud-based database service provided by MongoDB.
// It allows you to create and manage MongoDB databases online without installing anything on your system.



// ip addess
// Current IP Address (47.15.117.25/32) added!
// Visit Network Access to modify your settings.

// organization id = 68c6573abc494d12d9095ae2
// organization name = Vikas's Org - 2025-09-14

// link company
// mongodb+srv://Vikas-yadav:<db_password>@cluster0.tjnetp1.mongodb.net/?appName=Cluster0
