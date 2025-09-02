import mongoose from "mongoose";

import dotenv from "dotenv";
dotenv.config();  // this is required for loading 3rd party libraries


//export a function that connnects to db

const connectDB = () => {
    mongoose.connect(process.env.MONGO_URL)
.then (() => {
    console.log('Database Connected successfully');
})
.catch((err) => {
    console.log("Error connecting to Database");
})
}

export default connectDB; // default for importing one function