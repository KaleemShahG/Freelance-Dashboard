export default function Projects() {
  const projects = [
    { name: "Project A", status: "Completed" },
    { name: "Project B", status: "In Progress" },
    { name: "Project C", status: "Pending" },
    { name: "Project D", status: "Completed" },
  ];

  // Status colors
  const statusColors = {
    Completed: "bg-green-100 text-green-700",
    "In Progress": "bg-yellow-100 text-yellow-700",
    Pending: "bg-red-100 text-red-700",
  };

  return (
    <div className="p-4 sm:p-6 lg:p-10 min-h-screen bg-gray-50">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-blue-700 text-center lg:text-left">
        Projects
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              {project.name}
            </h3>
            <span
              className={`inline-block px-3 py-1 text-sm font-medium rounded-full ${statusColors[project.status]}`}
            >
              {project.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
