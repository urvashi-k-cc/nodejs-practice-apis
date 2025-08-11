export const errorHandler = (err, req, res, next) => {
  console.error(err); // for debugging in console

  res.status(err.status || 500).json({
    success: false,
    error: err.message || "Internal Server Error",
  });
};
