const validateParcel = (req, res, next) => {
  const { originHubId, destinationCity, weightKg, serviceType } = req.body || {};

  if (!originHubId) {
    return res.status(400).json({
      success: false,
      message: "Origin hub is required",
    });
  }

  if (
    !destinationCity ||
    typeof destinationCity !== "string" ||
    !destinationCity.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Destination city is required",
    });
  }

  if (
    weightKg === undefined ||
    weightKg === null ||
    weightKg === "" ||
    !Number.isFinite(Number(weightKg))
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid weight",
    });
  }

  if (serviceType !== undefined && !["standard", "express"].includes(serviceType)) {
    return res.status(400).json({
      success: false,
      message: "Invalid service type",
    });
  }

  next();
};

module.exports = validateParcel;
