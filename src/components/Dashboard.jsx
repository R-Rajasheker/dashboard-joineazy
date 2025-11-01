import React from "react";
import { FaUserCircle, FaEnvelope, FaUserTag, FaRegCheckCircle } from "react-icons/fa";

export default function UserDashboard({ user }) {
  return (
   <div className="flex-1 flex items-center justify-center">
    <div className="w-full max-w-4xl bg-gray-900 text-gray-200 p-8 rounded-xl shadow-xl border border-gray-700">
      {/* Header */}
      <div className="flex items-center gap-4 border-b border-gray-700 pb-4 mb-6">
        <FaUserCircle size={64} className="text-indigo-400" />
        <div>
          <h2 className="text-2xl font-semibold">{user.name}</h2>
          <p className="text-sm text-gray-400">Welcome back to your dashboard.</p>
        </div>
      </div>

      {/* User Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <DetailItem
          icon={<FaUserTag className="text-indigo-400" />}
          label="Role"
          value={user.role.charAt(0).toUpperCase() + user.role.slice(1)}
        />
        <DetailItem
          icon={<FaEnvelope className="text-indigo-400" />}
          label="Email"
          value={`${user.name.toLowerCase().replace(/\s+/g, ".")}@example.com`}
        />
        <DetailItem
          icon={<FaRegCheckCircle className="text-green-400" />}
          label="Status"
          value="Active"
          valueColor="text-green-400"
        />
        <DetailItem
          icon={<FaUserCircle className="text-indigo-400" />}
          label="User ID"
          value={user.id}
        />
      </div>

      {/* Divider */}
      <div className="my-6 border-t border-gray-700"></div>

      {/* Description */}
      <div className="text-sm leading-relaxed text-gray-400">
        {user.role === "admin" ? (
          <p>
            As an <span className="text-indigo-400 font-medium">Administrator</span>, 
            you can manage assignments, monitor student progress, and oversee 
            submissions. Use the sidebar to switch between views.
          </p>
        ) : (
          <p>
            As a <span className="text-indigo-400 font-medium">Student</span>, 
            you can access your assignments, check due dates, and submit your work directly.
          </p>
        )}
      </div>
    </div>
    </div>
  );
}

// ✅ Reusable detail item component
function DetailItem({ icon, label, value, valueColor }) {
  return (
    <div className="flex items-center gap-3 bg-gray-800 p-4 rounded-lg hover:bg-gray-750 transition">
      <div className="text-xl">{icon}</div>
      <div>
        <p className="text-sm text-gray-400">{label}</p>
        <p className={`text-base font-medium ${valueColor || "text-gray-200"}`}>{value}</p>
      </div>
    </div>
  );
}
