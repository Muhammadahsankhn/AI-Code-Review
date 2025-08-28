const express = require("express");
const router = express.Router();


const { registerUser, loginUser } = require("../controller/authController");
const upload = require("../config/multerConfig");

router.get("/", (req, res) => {
    res.send("user")
})

router.post("/register", upload.single("profilepic") , registerUser)

router.post("/login", loginUser)

module.exports = router;