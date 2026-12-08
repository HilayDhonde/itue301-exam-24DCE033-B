const parcelEvents = require("../events/parcelEvents");

parcelEvents.on("parcel:created", (parcel) => {
  console.log(`Parcel created: ${parcel.trackingNumber}`);
});

parcelEvents.on("parcel:statusChanged", ({ trackingNumber, status }) => {
  console.log(`Parcel ${trackingNumber} status changed to ${status}`);
});

parcelEvents.on(
  "parcel-booked",
  async (payload) => {
    let trackingId = "unknown";

    try {
      const {
        trackingId: eventTrackingId,
        destinationCity,
        customerEmail,
      } = payload;
      trackingId = eventTrackingId;

      console.log(
        `[NOTIFY] start ${new Date().toISOString()} trackingId=${trackingId} destinationCity=${destinationCity} customerEmail=${customerEmail}`,
      );

      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log(
        `[NOTIFY] done ${new Date().toISOString()} trackingId=${trackingId}`,
      );
    } catch (error) {
      console.error(
        `[NOTIFY] error ${new Date().toISOString()} trackingId=${trackingId}`,
        error,
      );
    }
  },
);
