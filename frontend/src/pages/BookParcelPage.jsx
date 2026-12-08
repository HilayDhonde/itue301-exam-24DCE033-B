import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const BookParcelPage = () => {
  const { token } = useAuth();

  const [hubs, setHubs] = useState([]);
  const [originHub, setOriginHub] = useState("");
  const [destinationCity, setDestinationCity] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [serviceType, setServiceType] = useState("standard");

  const [trackingId, setTrackingId] = useState("");

  const API = import.meta.env.VITE_API_URL;

  useEffect(() => {
    axios
      .get(`${API}/api/v1/hubs`)
      .then((res) => setHubs(res.data.hubs))
      .catch((err) => console.log(err));
  }, [API]);

  const base = 50 + 20 * Number(weightKg);

  const estimate = Math.round(serviceType === "express" ? base * 1.5 : base);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${API}/api/v1/parcels`,
        {
          originHubId: originHub,
          destinationCity,
          weightKg: Number(weightKg),
          serviceType,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setTrackingId(res.data.parcel.trackingId);
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed");
    }
  };

  return (
    <div>
      <h2>Book Parcel</h2>

      <form onSubmit={handleSubmit}>
        <select
          value={originHub}
          onChange={(e) => setOriginHub(e.target.value)}
          required
        >
          <option value="">Select Hub</option>

          {hubs.map((hub) => (
            <option key={hub._id} value={hub._id} disabled={!hub.isOperational}>
              {hub.name}
            </option>
          ))}
        </select>

        <input
          placeholder="Destination City"
          value={destinationCity}
          onChange={(e) => setDestinationCity(e.target.value)}
          required
        />

        <input
          type="number"
          min="0.1"
          max="30"
          step="0.1"
          value={weightKg}
          onChange={(e) => setWeightKg(e.target.value)}
          required
        />

        <select
          value={serviceType}
          onChange={(e) => setServiceType(e.target.value)}
        >
          <option value="standard">Standard</option>
          <option value="express">Express</option>
        </select>

        <h3>Estimated charge: ₹{estimate}</h3>

        <button type="submit">Book Parcel</button>
      </form>

      {trackingId && <h3>Booking successful! Tracking ID: {trackingId}</h3>}
    </div>
  );
};

export default BookParcelPage;
