const mongoose = require("mongoose"); // require mongoose bez add sample data inside the db schema Listing;
const initData =  require("./data.js"); // require sample data to store inside the schema of the db
const Listing = require("../models/listing.js"); // schema of the data structure

main()
    .then(()=>{
        console.log("connection to db succesfull")
    }).catch(err=>{console.log(err)});
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}
// intilize data with a initDB function that store data inside databases
const initDB = async ()=>{
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj)=>({...obj , owner:"694e645d8318d6771ef9002c"}));
    await Listing.insertMany(initData.data); // here initData is variable store the export data with . operator inside  inside data.js
    console.log("data was inserted");
}
initDB(); // call function to insert data inside db

// jab bhi hmre sare images lane gonge web pages pe tb hmm is folder ko node index.js se laa skte hai.


