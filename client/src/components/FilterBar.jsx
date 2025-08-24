export default function FilterBar({ search, setSearch }) {
  return (
    <div className="flex justify-center mb-4">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search plants..."
        className="border rounded px-4 py-2 w-80 focus:outline-none focus:ring focus:border-blue-300"
      />
    </div>
  );
}
