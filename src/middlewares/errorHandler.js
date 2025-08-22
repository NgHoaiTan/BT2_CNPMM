// src/middlewares/errorHandler.js

const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send(err.message || "Có lỗi xảy ra, vui lòng thử lại!");
};

module.exports = errorHandler;
