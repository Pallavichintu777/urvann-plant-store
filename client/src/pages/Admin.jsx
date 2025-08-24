import { useState } from "react";
import axios from "axios";

function Admin() {
    const [form, setForm] = useState({
        name: "",
        categories: "",          // comma-separated string
        price: "",
        imageUrl: "",            // ✅ always initialize to empty string
        inStock: true,           // default true
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (type === "checkbox") {
            setForm({ ...form, [name]: checked });
        } else {
            setForm({ ...form, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // validation: categories must not be empty
        if (!form.categories.trim()) {
            setMessage("❌ Please enter at least one category.");
            return;
        }

        try {
            const res = await axios.post(
                `${import.meta.env.VITE_API_URL}/plants`,
                {
                    name: form.name,
                    categories: form.categories.split(",").map(c => c.trim()),
                    price: Number(form.price),
                    imageUrl: form.imageUrl,
                    description: "Added from Admin Dashboard",
                    inStock: form.inStock,
                }
            );

            if (res.status === 201) {
                setMessage("✅ Plant added successfully!");
                setForm({
                    name: "",
                    categories: "",
                    price: "",
                    imageUrl: "",
                    inStock: true,
                });
            } else {
                setMessage("❌ Something went wrong.");
            }
        } catch (err) {
            setMessage("❌ Error adding plant. Check console.");
            console.error(err.response?.data || err.message);
        }
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await fetch("http://localhost:5000/api/plants/upload", {
                method: "POST",
                body: formData,
            });
            const data = await res.json();
            setForm({ ...form, imageUrl: data.imageUrl || "" }); // ✅ always fallback to ""
        } catch (err) {
            console.error("Image upload failed", err);
        }
    };

    return (
        <div className="max-w-lg mx-auto mt-10 p-6 bg-white shadow rounded">
            <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="text"
                    name="name"
                    placeholder="Plant Name"
                    value={form.name || ""}
                    onChange={handleChange}
                    className="w-full border px-3 py-2 rounded"
                    required
                />
                <input
                    type="text"
                    name="categories"
                    placeholder="Categories (comma-separated, e.g. Indoor, Air Purifying)"
                    value={form.categories || ""}
                    onChange={handleChange}
                    className="w-full border px-3 py-2 rounded"
                    required
                />
                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={form.price || ""}
                    onChange={handleChange}
                    className="w-full border px-3 py-2 rounded"
                    required
                />
                <input
                    type="text"
                    name="imageUrl"
                    placeholder="Image URL"
                    value={form.imageUrl || ""}
                    onChange={handleChange}
                    className="w-full border px-3 py-2 rounded"
                />

                <label className="flex items-center space-x-2">
                    <input
                        type="checkbox"
                        name="inStock"
                        checked={form.inStock}
                        onChange={handleChange}
                    />
                    <span>In Stock</span>
                </label>

                <button
                    type="submit"
                    className="bg-green-700 text-white px-4 py-2 rounded"
                >
                    Add Plant
                </button>
                <input type="file" onChange={handleImageUpload} />
            </form>

            {message && <p className="mt-3 text-center">{message}</p>}
        </div>
    );
}

export default Admin;
