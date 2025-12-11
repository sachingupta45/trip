import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../services/Firebase";
import Information from "../components/view-trip/Information";
import Hotels from "../components/view-trip/Hotels";
import Itinerary from "../components/view-trip/Itinerary";
import { Hotel } from "lucide-react";
import { Spinner } from "@/components/ui/spinner"

const ViewTrip = () => {
  const { id } = useParams();                 // get id from URL
  const [data, setData] = useState(null);     // useState (array destructuring)
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setError("No id provided in URL");
      return;
    }

    const getDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const docRef = doc(db, "aitrips", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setData(docSnap.data());
          console.log("Document data:", docSnap.data());
        } else {
          setError("No such document!");
          console.log("No such document!");
        }
      } catch (err) {
        setError(err.message || "Failed to fetch document");
        console.error("Error fetching document:", err);
      } finally {
        setLoading(false);
      }
    };

    getDetails();
  }, [id]);

  return (
    <div>

      {loading && <div className="flex items-center justify-center h-screen w-screen fixed inset-0">
        <Spinner className="w-16 h-16 text-blue-500" />
      </div>}

      {error && (
        <p style={{ color: "red" }}>
          Error: {error}
        </p>
      )}

      {!loading && !error && data && (
        <div className="trip-details p-10 md:px-44 xl:px-56">
          <Information trip={data} />

          <Hotels trip={data} />

          <Itinerary trip={data} />

        </div>
      )}
    </div>
  );
};

export default ViewTrip;
