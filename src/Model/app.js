const express = require("express");
const userRoute = require("../Route/userRoute");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "User API is running",
  });
});

app.use("/api/users", userRoute);

module.exports = app;
