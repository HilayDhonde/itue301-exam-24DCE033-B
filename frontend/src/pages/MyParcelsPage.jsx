import ParcelCard from '../components/ParcelCard.jsx'

const parcels = []

function MyParcelsPage() {
  return (
    <section className="panel">
      <h1>My parcels</h1>
      {parcels.length ? (
        <div className="parcel-list">
          {parcels.map((parcel) => (
            <ParcelCard key={parcel.trackingNumber} parcel={parcel} />
          ))}
        </div>
      ) : (
        <p>Your parcel bookings will appear here.</p>
      )}
    </section>
  )
}

export default MyParcelsPage
