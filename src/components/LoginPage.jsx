import React from "react";

export default function LoginPage({ onLogin }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden w-full max-w-4xl grid md:grid-cols-2">
        
        {/* Student Login */}
        <div className="flex flex-col items-center justify-center p-10 bg-gray-50 hover:bg-gray-100 transition">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Student Login</h2>
          <p className="text-sm text-gray-500 mb-6 text-center">
            Access your assignments and submit your work easily.
          </p>
          <button
            onClick={() => onLogin("student")}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Login as Student
          </button>
        </div>

        {/* Admin Login */}
        <div className="flex flex-col items-center justify-center p-10 bg-gray-50 hover:bg-gray-100 transition">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Admin Login</h2>
          <p className="text-sm text-gray-500 mb-6 text-center">
            Create and track assignments for all students.
          </p>
          <button
            onClick={() => onLogin("admin")}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          >
            Login as Admin
          </button>
        </div>
      </div>
    </div>
  );
}
