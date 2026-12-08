require("dotenv").config();

const mongoose = require("mongoose");
const Hub = require("../models/Hub");

const hubs = [
  { name: "Mumbai Central Hub", city: "Mumbai", pincode: "400001", isOperational: true },
  { name: "Pune City Hub", city: "Pune", pincode: "411001", isOperational: true },
  { name: "Nashik Hub", city: "Nashik", pincode: "422001", isOperational: false },
];

async function seedHubs() {
  await mongoose.connect(process.env.MONGO_URI);

  try {
    for (const hub of hubs) {
      await Hub.updateOne(
        { name: hub.name, city: hub.city },
        { $set: hub },
        { upsert: true, runValidators: true },
      );
    }

    console.log(`Seeded ${hubs.length} hubs`);
  } finally {
    await mongoose.disconnect();
  }
}

seedHubs().catch((error) => {
  console.error("Failed to seed hubs:", error);
  process.exitCode = 1;
});
