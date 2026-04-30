module.exports.isLoggedIn = (req, res, next) => {
  if (!req.session.userId) {
    req.flash("error", "You must be logged in to do that.");
    return res.redirect("/login");
  }
  next();
};
