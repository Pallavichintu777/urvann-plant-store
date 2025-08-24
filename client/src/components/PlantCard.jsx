export default function PlantCard({ plant }) {
  return (
    <div className="border rounded shadow p-4">
      <img
        src={plant.imageUrl || "/placeholder.png"}
        alt={plant.name}
        className="w-full h-40 object-cover rounded"
      />
      <h2 className="font-bold text-lg mt-2">{plant.name}</h2>
      <p className="text-gray-600">
        {Array.isArray(plant.categories) ? plant.categories.join(", ") : "Uncategorized"}
      </p>
      <p className="text-green-700 font-semibold">₹{plant.price}</p>
    </div>
  );
}
