const mongoose = require("mongoose");

const dbURL = process.env.MONGO_URI

const dbConnect = () => {
  mongoose.connect(dbURL)
    .then(() => console.log("mongodb connected successfully"))
    .catch((err) => console.log("error in database connection", err))
}

module.exports = dbConnect