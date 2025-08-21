const express = require("express");
const path = require("path");
const app = express();
const PORT = 8000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "Pages"));

app.use(express.static(path.join(__dirname, "assets")));

// Routes
app.get("/", (req, res) => {
  res.render("Home", { title: "Login page" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
