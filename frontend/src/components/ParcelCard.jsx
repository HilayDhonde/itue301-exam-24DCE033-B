function ParcelCard({ parcel }) {
  return (
    <article className="parcel-card">
      <div>
        <h2>{parcel.trackingNumber}</h2>
        <p>Destination: {parcel.destination}</p>
      </div>
      <span className="status">{parcel.status}</span>
    </article>
  )
}

export default ParcelCard
