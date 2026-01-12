require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path");
const app = express();




app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

require("./config/firebase"); // firebase init

app.use("/", require("./routes/auth.routes"));
app.use("/", require("./routes/blog.routes"));
app.use("/", require("./routes/interaction.routes"));

const port = process.env.PORT || 3000;
app.listen(port, () => {
console.log(`Server running on port ${port}`);
});
