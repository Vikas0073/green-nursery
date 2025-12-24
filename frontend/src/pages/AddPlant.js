import { useState } from "react";
import axios from "axios";

export default function AddPlant() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null); // 📸 new state for image

  const addPlant = async () => {
    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();
      formData.append("name", name);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("description", description);
      if (image) formData.append("image", image); // append image

      const res = await axios.post(
        "http://localhost:5000/api/plants",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`, // include Bearer
            "Content-Type": "multipart/form-data"
          }
        }
      );

      alert(res.data.msg);

      // clear form
      setName("");
      setPrice("");
      setCategory("");
      setDescription("");
      setImage(null);
    } catch (err) {
      alert(err.response?.data?.msg || "Error adding plant");
    }
  };

  return (
    <div>
      <h2>Add Plant (Admin)</h2>

      <input
        placeholder="Plant Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <input
        placeholder="Price"
        value={price}
        onChange={e => setPrice(e.target.value)}
      />

      <input
        placeholder="Category (Indoor/Outdoor)"
        value={category}
        onChange={e => setCategory(e.target.value)}
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />

      {/* 📸 New input for image */}
      <input
        type="file"
        accept="image/*"
        onChange={e => setImage(e.target.files[0])}
      />

      <button onClick={addPlant}>Add Plant</button>
    </div>
  );
}
