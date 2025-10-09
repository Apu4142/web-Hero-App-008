import axios from "axios";
import { useEffect, useState } from "react";

const useApps = () => {
  const [apps, setApps] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApps = async () => {
      try {
        setLoading(true);
        const response = await axios.get("/AppsData.json");
        setApps(response.data || []);
      } catch (err) {
        console.error("Error fetching apps:", err);
        setError(err.message || "Failed to load apps");
      } finally {
        setTimeout(() => setLoading(false), 1000);
      }
    };

    fetchApps();
  }, []);

  return { apps, error, loading };
};

export default useApps;
