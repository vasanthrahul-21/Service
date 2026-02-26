import React, { useState, useEffect } from "react";
import { ref, push, onValue } from "firebase/database";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { database } from "../firebase";

const ServiceProvider = () => {
  const [provider, setProvider] = useState(null);
  const [slot, setSlot] = useState({ date: "", time: "" });
  const [availableSlots, setAvailableSlots] = useState([]);

  const auth = getAuth();

  // 🔹 Get Logged-in Provider Details
  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        const providerRef = ref(database, "providers/" + user.uid);

        onValue(providerRef, (snapshot) => {
          if (snapshot.exists()) {
            setProvider({
              uid: user.uid,
              ...snapshot.val(),
            });
          }
        });
      }
    });
  }, []);

  // 🔹 Add Free Slot
  const handleAddSlot = async (e) => {
    e.preventDefault();

    if (!provider) {
      alert("Provider not found");
      return;
    }

    try {
      await push(ref(database, "slots"), {
        providerId: provider.uid,
        providerName: provider.name,
        service: provider.service,
        date: slot.date,
        time: slot.time,
      });

      alert("Slot Added Successfully ✅");
      setSlot({ date: "", time: "" });
    } catch (error) {
      console.error(error);
      alert("Error adding slot ❌");
    }
  };

  // 🔹 Fetch Only This Provider Slots
  useEffect(() => {
    if (!provider) return;

    const slotRef = ref(database, "slots");

    onValue(slotRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const filteredSlots = Object.values(data).filter(
          (item) => item.providerId === provider.uid
        );
        setAvailableSlots(filteredSlots);
      } else {
        setAvailableSlots([]);
      }
    });
  }, [provider]);

  return (
    <div className="min-h-screen bg-blue-50 p-6">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold text-blue-700 text-center mb-8">
          Provider Dashboard
        </h1>

        {/* Provider Details */}
        {provider && (
          <div className="bg-white p-6 rounded-xl shadow-md mb-8 border border-blue-100">
            <h2 className="text-xl font-semibold text-blue-600 mb-4">
              Your Details
            </h2>

            <p><strong>Name:</strong> {provider.name}</p>
            <p><strong>Service:</strong> {provider.service}</p>
            <p><strong>Location:</strong> {provider.location}</p>
          </div>
        )}

        {/* Add Slot */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-8 border border-blue-100">
          <h2 className="text-xl font-semibold text-blue-600 mb-4">
            Add Free Slot
          </h2>

          <form onSubmit={handleAddSlot} className="space-y-4">
            <input
              type="date"
              value={slot.date}
              onChange={(e) =>
                setSlot({ ...slot, date: e.target.value })
              }
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              required
            />

            <input
              type="time"
              value={slot.time}
              onChange={(e) =>
                setSlot({ ...slot, time: e.target.value })
              }
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              required
            />

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Add Slot
            </button>
          </form>
        </div>

        {/* Show Provider Slots */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
          <h2 className="text-xl font-semibold text-blue-600 mb-4">
            Your Available Slots
          </h2>

          {availableSlots.length === 0 ? (
            <p className="text-gray-500">No slots added yet</p>
          ) : (
            <div className="grid md:grid-cols-3 gap-4">
              {availableSlots.map((item, index) => (
                <div
                  key={index}
                  className="bg-blue-100 p-4 rounded-lg"
                >
                  <p className="font-semibold text-blue-700">
                    📅 {item.date}
                  </p>
                  <p className="text-blue-600">
                    ⏰ {item.time}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default ServiceProvider;
