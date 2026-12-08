const requestLogger = (req, res, next) => {
  const start = Date.now();
  const requestPath = req.originalUrl || req.url;

  res.on("finish", () => {
    const duration = Date.now() - start;

    console.log(
      `[${req.method}] [${requestPath}] [${res.statusCode}] [${duration}ms]`,
    );
  });

  next();
};

module.exports = requestLogger;
