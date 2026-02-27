export default function About() {
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-4xl font-bold text-indigo-600 mb-6">
        About This Project
      </h2>

      <div className="bg-white shadow-md rounded-xl p-6 space-y-4">
        <p>
          This Library Management System is built using modern web technologies
          including React, TypeScript, Tailwind CSS, and a secure backend API.
        </p>

        <p>
          The system supports authentication, role-based access control, and
          dynamic UI rendering for administrators and users.
        </p>

        <p>
          Designed with scalability and maintainability in mind.
        </p>
      </div>
    </div>
  );
}