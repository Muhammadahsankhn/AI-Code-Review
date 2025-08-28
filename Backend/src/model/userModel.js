const mongoose = require("mongoose")

const userSchema = mongoose.Schema({
    fullname: {
        type: String,
        minLength: 3,
        trim: true
    },
    email: String,
    password: String,
    profilepic: {
        type: String,
        default: "default.jpg"
    }
})

module.exports = mongoose.model("user", userSchema)