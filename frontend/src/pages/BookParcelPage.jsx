import { useState } from "react";

const BookParcelPage = () => {
  const [originHub, setOriginHub] = useState("");
  const [destinationCity, setDestinationCity] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [serviceType, setServiceType] = useState("standard");

  const baseCharge = 50 + 20 * Number(weightKg);

  const estimate = Math.round(
    serviceType === "express" ? baseCharge * 1.5 : baseCharge,
  );

  return (
    <div>
      <h2>Book Parcel</h2>

      <form>
        <input
          placeholder="Origin Hub"
          value={originHub}
          onChange={(e) => setOriginHub(e.target.value)}
        />

        <input
          placeholder="Destination City"
          value={destinationCity}
          onChange={(e) => setDestinationCity(e.target.value)}
        />

        <input
          type="number"
          placeholder="Weight in KG"
          value={weightKg}
          onChange={(e) => setWeightKg(e.target.value)}
        />

        <select
          value={serviceType}
          onChange={(e) => setServiceType(e.target.value)}
        >
          <option value="standard">Standard</option>
          <option value="express">Express</option>
        </select>

        <h3>Estimated charge: ₹{estimate}</h3>

        <button type="button">Book Parcel</button>
      </form>
    </div>
  );
};

export default BookParcelPage;
