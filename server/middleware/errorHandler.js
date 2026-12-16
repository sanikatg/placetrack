export const errorHandler = (err, req, res, next) => {
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: messages.join(", ") });
  }

  console.error(err.stack);
  res.status(500).json({ message: err.message || "Internal Server Error" });
};