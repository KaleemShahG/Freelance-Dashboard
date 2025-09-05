import { Link } from "react-router-dom";
import { FaHome, FaProjectDiagram, FaUser } from "react-icons/fa";

export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-900 text-white h-screen shadow-soft fixed">
      <h2 className="text-2xl font-bold p-4 border-b border-gray-700">Dashboard</h2>
      <nav className="flex flex-col p-4 space-y-4">
        <Link to="/" className="flex items-center gap-2 hover:text-blue-400">
          <FaHome /> Overview
        </Link>
        <Link to="/projects" className="flex items-center gap-2 hover:text-blue-400">
          <FaProjectDiagram /> Projects
        </Link>
        <Link to="/profile" className="flex items-center gap-2 hover:text-blue-400">
          <FaUser /> Profile
        </Link>
      </nav>
    </div>
  );
}
