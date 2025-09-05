import { FaUser, FaCode, FaGithub, FaBriefcase } from "react-icons/fa";

export default function Profile() {
  return (
    <div className="p-4 sm:p-6 lg:p-10 min-h-screen bg-gray-50 flex justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition max-w-xl w-full">
        {/* Avatar */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-3xl font-bold shadow-inner">
            SK
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mt-4">
            Syed Kaleem Shah
          </h2>
          <p className="text-blue-600 font-medium mt-1">Frontend Developer</p>
        </div>

        {/* Info */}
        <div className="space-y-4 text-gray-700">
          <div className="flex items-center gap-3">
            <FaBriefcase className="text-blue-500" />
            <span className="font-medium">Frontend Developer</span>
          </div>

          <div className="flex items-start gap-3">
            <FaCode className="text-green-500 mt-1" />
            <span>
              <strong>Skills:</strong> HTML, CSS, JavaScript, React, Tailwind,
              TypeScript, Node.js
            </span>
          </div>

          <div className="flex items-center gap-3">
            <FaGithub className="text-gray-800" />
            <span>
              <strong>GitHub:</strong>{" "}
              <a
                href="https://github.com/KaleemShahG"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800"
              >
                View Projects
              </a>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
