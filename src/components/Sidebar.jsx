import React from "react";
import { BiUserCircle, BiLogOut } from "react-icons/bi";
import {
  FaTachometerAlt,
  FaFileAlt,
  FaUsers,
  FaClipboardList,
  FaCalendarAlt,
} from "react-icons/fa";

export default function Sidebar({
  user,
  onRoleChange,
  onLogout,
  users,
  onTabChange,
  activeTab,
}) {
  // Filter only student users (for Student login dropdown)
  const studentList = users.filter((u) => u.role === "student");

  return (
    <div className="w-64 h-screen bg-gray-700 text-gray-200 flex flex-col justify-between">
      {/* Top Profile / Selector */}
      <div>
        <div className="p-4 border-b border-gray-600">
          <div className="flex items-center space-x-2">
  <BiUserCircle size={50} className="text-gray-200" />
  <select
    value={user ? user.id : ""}
    onChange={(e) => {
      const value = e.target.value;
      if (value === "logout") {
        onLogout(); // Trigger logout
      } else {
        onRoleChange(value); // Change user
      }
    }}
    className="w-full bg-gray-900 text-sm text-gray-200 px-2 py-2 rounded-md cursor-pointer"
  >
    
    {user?.role === "admin" &&
      users
        .filter((u) => u.role === "admin")
        .map((u) => (
          <option key={u.id} value={u.id}>
            {u.name} ({u.role})
          </option>
        ))}

    {user?.role === "student" &&
      users
        .filter((u) => u.role === "student")
        .map((u) => (
          <option key={u.id} value={u.id}>
            {u.name}
          </option>
        ))}

    
    <option value="logout" className="text-red-500 font-semibold">
      Logout
    </option>
  </select>
</div>


          <div className="text-xs text-gray-400 mt-1 uppercase">
            {user ? user.role : "No role selected"}
          </div>
        </div>

        {/* Sidebar Menu */}
        <div className="p-4 space-y-6">
          <div>
            <p className="text-xs uppercase text-gray-400 mb-2">Main</p>
            <NavItem
              icon={<FaTachometerAlt />}
              label="Dashboard"
              active={activeTab === "dashboard"}
              onClick={() => onTabChange("dashboard")}
            />
          </div>

          {user?.role === "admin" && (
            <>
              <Section title="Assignments">
                <NavItem
                  icon={<FaFileAlt />}
                  label="Manage Assignments"
                  active={activeTab === "assignments"}
                  onClick={() => onTabChange("assignments")}
                />
              </Section>

              
            </>
          )}

          {user?.role === "student" && (
            <>
              <Section title="Assignments">
                <NavItem
                  icon={<FaClipboardList />}
                  label="My Assignments"
                  active={activeTab === "assignments"}
                  onClick={() => onTabChange("assignments")}
                />
              </Section>

              
            </>
          )}
        </div>
      </div>

      {/* Footer / Logout */}
      <div className="p-4 border-t border-gray-600 flex items-center justify-between text-xs text-gray-300">
        <span>© 2025 RR</span>
        {user && (
          <button
            onClick={onLogout}
            className="flex items-center gap-1 text-red-400 hover:text-red-500 transition text-sm"
          >
            <BiLogOut size={16} />
            Logout
          </button>
        )}
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div>
      <p className="text-xs uppercase text-gray-400 mb-2">{title}</p>
      {children}
    </div>
  );
}

function NavItem({ icon, label, onClick, active }) {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 px-2 py-2 rounded-md cursor-pointer transition ${
        active ? "bg-indigo-600 text-white" : "hover:bg-gray-800"
      }`}
    >
      <span className="text-lg">{icon}</span>
      <span className="text-sm">{label}</span>
    </div>
  );
}
