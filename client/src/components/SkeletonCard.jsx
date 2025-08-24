export default function SkeletonCard() {
  return (
    <div className="border rounded shadow p-4 animate-pulse">
      <div className="bg-gray-300 h-40 w-full rounded"></div>
      <div className="h-4 bg-gray-300 rounded mt-2 w-3/4"></div>
      <div className="h-4 bg-gray-300 rounded mt-1 w-1/2"></div>
    </div>
  );
}
