import { useEffect, useState } from "react";
import axios from "axios";
import Header from "./components/Header";
import Gallery from "./components/Gallery";
import Pagination from "./components/Pagination";

function App() {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getData = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=24`
      );

      setUserData(response.data);
    } catch (err) {
      setError("Failed to load images");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, [index]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white p-6">
      <Header />

      <Gallery
        loading={loading}
        userData={userData}
        error={error}
      />

      <Pagination
        index={index}
        loading={loading}
        setIndex={setIndex}
      />
    </div>
  );
}

export default App;
