const parcelEvents = require("../events/parcelEvents");

parcelEvents.on("parcel:created", (parcel) => {
  console.log(`Parcel created: ${parcel.trackingNumber}`);
});

parcelEvents.on("parcel:statusChanged", ({ trackingNumber, status }) => {
  console.log(`Parcel ${trackingNumber} status changed to ${status}`);
});
