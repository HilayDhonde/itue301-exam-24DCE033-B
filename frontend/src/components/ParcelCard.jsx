const ParcelCard = ({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) => {
  const colors = {
    booked: "blue",
    "in-transit": "orange",
    "out-for-delivery": "purple",
    delivered: "green",
    cancelled: "grey",
  };

  return (
    <div className="parcel-card">
      <h3>{trackingId}</h3>

      <p>Destination: {destinationCity}</p>
      <p>Weight: {weightKg} kg</p>
      <p>Service: {serviceType}</p>
      <p>Charge: ₹{charge}</p>

      {serviceType === "express" && <span>EXPRESS</span>}

      <p
        style={{
          color: colors[status],
          fontWeight: "bold",
        }}
      >
        {status.toUpperCase()}
      </p>

      {status === "booked" && (
        <button onClick={() => onCancel(trackingId)}>Cancel</button>
      )}
    </div>
  );
};

export default ParcelCard;
