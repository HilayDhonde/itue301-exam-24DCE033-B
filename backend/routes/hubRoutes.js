const express = require("express");
const cache = require("../utils/cache");
const Hub = require("../models/Hub");
const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");

const router = express.Router();
const HUBS_CACHE_KEY = "hubs:all";

router.get("/", async (req, res, next) => {
  try {
    const cachedHubs = cache.get(HUBS_CACHE_KEY);

    if (cachedHubs !== undefined) {
      res.set("X-Cache", "HIT");

      return res.status(200).json({
        success: true,
        hubs: cachedHubs,
      });
    }

    const hubs = await Hub.find();

    cache.set(HUBS_CACHE_KEY, hubs, 60);

    res.set("X-Cache", "MISS");

    res.status(200).json({
      success: true,
      hubs,
    });
  } catch (error) {
    next(error);
  }
});

router.patch("/:id", authGuard, authorize("agent"), async (req, res, next) => {
  try {
    const allowedFields = ["name", "city", "pincode", "isOperational"];
    const updates = {};
    const body = req.body || {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(body, field)) {
        updates[field] = body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid hub fields provided",
      });
    }

    const hub = await Hub.findByIdAndUpdate(req.params.id, updates, {
      returnDocument: "after",
      runValidators: true,
    });

    if (!hub) {
      return res.status(404).json({
        success: false,
        message: "Hub not found",
      });
    }

    cache.del(HUBS_CACHE_KEY);

    return res.status(200).json({
      success: true,
      hub,
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
