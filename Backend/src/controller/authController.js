const userModel = require("../model/userModel");
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken")

const { generateToken } = require("../utils/generateToken");


module.exports.registerUser = async (req, res) => {

    try {
        let { fullname, email, password } = req.body;

        let user = await userModel.findOne({ email })
        if (user) return res.status(500).send("user already registered!")

        bcrypt.genSalt(10, (err, salt) => {
            bcrypt.hash(password, salt, async (err, hash) => {
                if (err) return res.send(err.message);
                else {
                    let createUser = await userModel.create({
                        fullname,
                        email,
                        password: hash,
                        profilepic: req.file ? req.file.filename : "default.jpg"


                    })

                    let token = generateToken(createUser)
                    res.cookie("token", token)
                    res.status(201).json({
                        success: true,
                        message: "User created successfully!",
                        user: {
                            id: createUser._id,
                            fullname: createUser.fullname,
                            email: createUser.email,
                            profilepic: createUser.profilepic // <-- yeh hi frontend ko chahiye
                        }
                    });

                }
            })
        })
    } catch (err) {
        console.log(err.message);

    }

}


module.exports.loginUser = async (req, res) => {
  try {
    let { email, password } = req.body;

    let user = await userModel.findOne({ email });
    if (!user) return res.status(401).json({ success: false, message: "Email and password incorrect" });

    bcrypt.compare(password, user.password, (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ success: false, message: "Server error" });
      }

      if (result) {
        let token = generateToken(user);
        res.cookie("token", token, { httpOnly: true, sameSite: "lax", secure: false });
        return res.status(200).json({
          success: true,
          user: {
            fullname: user.fullname,
            email: user.email,
            profilepic: user.profilepic || "default.jpg"
          }
        });
      } else {
        return res.status(401).json({ success: false, message: "Email and Password incorrect" });
      }
    });
  } catch (err) {
    console.log("Error", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
