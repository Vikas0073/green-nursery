import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [plants, setPlants] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  const loadPlants = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/plants");
      setPlants(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const deletePlant = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/plants/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      loadPlants();
    } catch (err) {
      alert(err.response?.data?.msg || "Error deleting plant");
    }
  };

  useEffect(() => {
    loadPlants();
  }, []);

  return (
    <div className="container my-4">
      <h1 className="text-center mb-4">🌱 GreenGrow Nursery</h1>

      <div className="row">
        {plants.map((p) => (
          <div key={p._id} className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <img
                src={`http://localhost:5000/uploads/${p.image}`}
                className="card-img-top"
                alt={p.name}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{p.name}</h5>
                <p className="card-text">{p.description}</p>
                <h6>₹{p.price}</h6>

                {user?.isAdmin && (
                  <button
                    className="btn btn-danger mt-auto"
                    onClick={() => deletePlant(p._id)}
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
