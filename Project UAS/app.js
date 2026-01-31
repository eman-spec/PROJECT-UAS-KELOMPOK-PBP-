require("dotenv").config();

const express = require("express");
const path = require("path");
const movieRoutes = require("./routes/movieRoutes");

const app = express();

// setting view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// routes
app.use("/", movieRoutes);

// server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});
