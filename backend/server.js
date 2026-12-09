const express = require("express");
const cors = require("cors");
const db = require("./config/db");
const registrationRoutes = require("./routes/registrationRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/registrations", registrationRoutes);


app.get("/", (req, res) => {
    res.send("Student Event Management API Running");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});