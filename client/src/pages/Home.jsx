import { useEffect, useState } from "react";
import { getPlants } from "../lib/api";
import useDebounce from "../hooks/useDebounce";
import FilterBar from "../components/FilterBar";
import PlantCard from "../components/PlantCard";
import SkeletonCard from "../components/SkeletonCard";

export default function Home() {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    setLoading(true);
    getPlants({ q: debouncedSearch }) // backend expects 'q' for search
      .then((res) => setPlants(res.data)) // use res.data directly
      .catch((err) => console.error("API error:", err))
      .finally(() => setLoading(false));
  }, [debouncedSearch]);

  return (
    <div className="p-4">
      <FilterBar search={search} setSearch={setSearch} />

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : plants.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {plants.map((p) => <PlantCard key={p._id} plant={p} />)}
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-8">No plants found.</p>
      )}
    </div>
  );
}
