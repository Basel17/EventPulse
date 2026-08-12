const jwt = require("jsonwebtoken");
const AppError = require("../utils/AppError");

const requireAuth = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return next(new AppError("Authentication required", 401));
  }

  const token = header.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = {
      id: decoded.id,
      role: decoded.role,
      iat: decoded.iat,
      exp: decoded.exp
    };
    next();
  } catch {
    next(new AppError("Invalid or expired token", 401));
  }
};

const requireRole = (...roles) => (req, res, next) => {
  if (!req.user) return next(new AppError("Authentication required", 401));
  if (!roles.includes(req.user.role)) {
    return next(new AppError("Access denied", 403));
  }
  next();
};

module.exports = { requireAuth, requireRole };
