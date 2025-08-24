import { useState } from "react";

export default function AdminModal({ onSave }) {
  const [form, setForm] = useState({ name: "", category: "", price: "", image: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    onSave(form);
    setForm({ name: "", category: "", price: "", image: "" });
  };

  return (
    <div className="border p-4 rounded bg-white shadow">
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} className="border p-2 w-full mb-2" />
      <input name="category" placeholder="Category" value={form.category} onChange={handleChange} className="border p-2 w-full mb-2" />
      <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} className="border p-2 w-full mb-2" />
      <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} className="border p-2 w-full mb-2" />
      <button onClick={handleSubmit} className="bg-green-700 text-white px-4 py-2 rounded">Add Plant</button>
    </div>
  );
}
