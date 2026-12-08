const express = require("express");
const router = express.Router();

const Parcel = require("../models/Parcel");
const Hub = require("../models/Hub");

const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");
const validateParcel = require("../middleware/validateParcel");
const parcelEvents = require("../events/parcelEvents");

const crypto = require("crypto");

router.post(
  "/",
  authGuard,
  authorize("customer"),
  validateParcel,
  async (req, res, next) => {
    try {
      const { originHubId, destinationCity, weightKg, serviceType } = req.body;

      const hub = await Hub.findById(originHubId);

      if (!hub || !hub.isOperational) {
        return res.status(400).json({
          success: false,
          message: "Hub does not exist or is not operational",
        });
      }

      let charge = 50 + 20 * weightKg;

      if (serviceType === "express") {
        charge *= 1.5;
      }

      charge = Math.round(charge);

      const parcel = await Parcel.create({
        trackingId: "SP" + Date.now() + crypto.randomInt(100, 999),

        customerId: req.user.id,

        originHubId,

        destinationCity,

        weightKg,

        serviceType,

        charge,
      });

      res.status(201).json({
        success: true,
        parcel,
      });
    } catch (error) {
      next(error);
    }
  },
);

router.get("/my", authGuard, authorize("customer"), async (req, res, next) => {
  try {
    const parcels = await Parcel.find({
      customerId: req.user.id,
    })
      .populate("originHubId", "name city")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      parcels,
    });
  } catch (error) {
    next(error);
  }
});

router.patch("/:id/cancel", authGuard, async (req, res, next) => {
  try {
    const parcel = await Parcel.findById(req.params.id);

    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: "Parcel not found",
      });
    }

    if (parcel.customerId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not parcel owner",
      });
    }

    if (parcel.status !== "booked") {
      return res.status(400).json({
        success: false,
        message: "Parcel cannot be cancelled",
      });
    }

    parcel.status = "cancelled";

    await parcel.save();

    res.json({
      success: true,
      parcel,
    });
  } catch (error) {
    next(error);
  }
});

router.patch(
  "/:id/status",
  authGuard,
  authorize("agent"),
  async (req, res, next) => {
    try {
      const parcel = await Parcel.findById(req.params.id);

      if (!parcel) {
        return res.status(404).json({
          success: false,
          message: "Parcel not found",
        });
      }

      const FLOW = ["booked", "in-transit", "out-for-delivery", "delivered"];
      const currentStatusIndex = FLOW.indexOf(parcel.status);

      if (currentStatusIndex < 0 || currentStatusIndex === FLOW.length - 1) {
        return res.status(400).json({
          success: false,
          message: "Parcel has no next status",
        });
      }

      parcel.status = FLOW[currentStatusIndex + 1];

      await parcel.save();
      parcelEvents.emit("parcel:statusChanged", {
        trackingNumber: parcel.trackingId,
        status: parcel.status,
      });

      res.json({
        success: true,
        parcel,
      });
    } catch (error) {
      next(error);
    }
  },
);

module.exports = router;
