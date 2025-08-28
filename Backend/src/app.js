const express = require("express");
const app = express();
const cookieParser = require("cookie-parser")
const airoute = require("./routes/ai.routes")
const usersRouter = require("./routes/userRoute")
const cors = require("cors")
require("dotenv").config();
const path = require("path");



const db = require('./config/mongooseConnection')

const corsOptions = {
    origin: "http://localhost:5173",
    credentials: true, // allow cookies/auth headers
};

app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/images", express.static(path.join(__dirname, "public/images/upload")));





app.get('/', (req, res) => {
    res.send("Hello")
})

app.use("/ai", airoute)

app.use("/users", usersRouter)


module.exports = app