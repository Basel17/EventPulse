const errorHandler = (err, req, res, next) => {
  const status = err.statusCode || (err.name === "ValidationError" ? 422 : 500);

  if (res.headersSent) return next(err);

  if (err.name === "ValidationError") {
    return res.status(422).json({
      message: "Validation failed",
      errors: Object.values(err.errors).map((e) => ({
        field: e.path,
        message: e.message
      }))
    });
  }

  if (err.code === 11000) {
    return res.status(400).json({
      message: "Duplicate value",
      fields: Object.keys(err.keyPattern || {})
    });
  }

  return res.status(status).json({
    message: err.isOperational ? err.message : "Internal server error"
  });
};

module.exports = errorHandler;
