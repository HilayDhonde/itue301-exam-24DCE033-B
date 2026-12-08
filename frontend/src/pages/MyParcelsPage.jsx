import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import ParcelCard from "../components/ParcelCard";
import { useNavigate } from "react-router-dom";

const MyParcelsPage = () => {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filter, setFilter] = useState("All");

  const API = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchParcels = async () => {
      try {
        const res = await axios.get(`${API}/api/v1/parcels/my`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setParcels(res.data.parcels);
      } catch (err) {
        if (err.response?.status === 401) {
          logout();
          navigate("/");
        } else {
          setError("Unable to load your parcels. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchParcels();
  }, [API, token]);

  const cancelParcel = async (id) => {
    try {
      const res = await axios.patch(
        `${API}/api/v1/parcels/${id}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const updated = res.data.parcel;

      setParcels((prev) => prev.map((p) => (p._id === id ? updated : p)));
    } catch (err) {
      alert(err.response?.data?.message || "Cancellation failed");
    }
  };

  const filteredParcels =
    filter === "All" ? parcels : parcels.filter((p) => p.status === filter);

  if (loading) return <h3>Loading your parcels...</h3>;

  if (error) return <h3>{error}</h3>;

  return (
    <div>
      <h2>My Parcels</h2>

      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option>All</option>
        <option value="booked">booked</option>
        <option value="in-transit">in-transit</option>
        <option value="out-for-delivery">out-for-delivery</option>
        <option value="delivered">delivered</option>
        <option value="cancelled">cancelled</option>
      </select>

      {filteredParcels.map((parcel) => (
        <ParcelCard
          key={parcel._id}
          trackingId={parcel.trackingId}
          destinationCity={parcel.destinationCity}
          weightKg={parcel.weightKg}
          serviceType={parcel.serviceType}
          status={parcel.status}
          charge={parcel.charge}
          onCancel={() => cancelParcel(parcel._id)}
        />
      ))}
    </div>
  );
};

export default MyParcelsPage;
