export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "SuperAdmin") {
    next();
  } else {
    res.status(403).json({ message: "Access denied: Admins only" });
  }
};
