import { Link } from "react-router-dom";

export default function TopBar() {
  return (
    <header className="bg-green-700 text-white p-4 flex justify-between">
      <h1 className="font-bold text-lg">🌱 Urvann Plant Store</h1>
      <nav>
        <Link to="/" className="px-2">Home</Link>
        <Link to="/admin" className="px-2">Admin</Link>
      </nav>
    </header>
  );
}
