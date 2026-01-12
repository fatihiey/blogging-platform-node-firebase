const jwt = require("jsonwebtoken");

const isAuthenticated = (req, res, next) => {
  const token = req.cookies.authentication_status;

  if (!token) return res.redirect("/login");

  try {
    const decoded = jwt.verify(token, process.env.JWT_AUTH_TOKEN);
    req.user = decoded;
    next();
  } catch (err){
    return res.redirect("/login");
  }
};

module.exports = { isAuthenticated };
