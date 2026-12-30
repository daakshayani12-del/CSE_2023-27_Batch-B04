require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
    origin: "http://localhost:3000"
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Smart Mall Backend Running Successfully");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});