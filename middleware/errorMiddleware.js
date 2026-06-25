const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err instanceof Error && err.name === "MulterError") {
    let message = err.message;
    let statusCode = 400;

    if (err.code === "LIMIT_FILE_SIZE") {
      message = "Image file is too large. Maximum size is 5 MB.";
    } else if (err.code === "LIMIT_UNEXPECTED_FILE") {
      message = "Invalid file upload. Only image files are allowed.";
    }

    return res.status(statusCode).json({
      success: false,
      message,
    });
  }

  if (err.message && err.message.includes("Malformed part header")) {
    return res.status(400).json({
      success: false,
      message: "Malformed multipart upload. Check that you are sending a valid image file with multipart/form-data.",
    });
  }

  return res.status(500).json({
    success: false,
    message: err.message || "Server error",
  });
};

module.exports = {
  errorHandler,
};
