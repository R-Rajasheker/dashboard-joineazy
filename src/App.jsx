import React, { useEffect, useState } from "react";
import { initMockData, getUsers } from "./utils/storage";
import Sidebar from "./components/Sidebar";
import AssignmentsTab from "./components/AssignmentsTab";
import UserDashboard from "./components/Dashboard";
import LoginPage from "./components/LoginPage";

export default function App() {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState("dashboard");

  useEffect(() => {
    initMockData();
    setUsers(getUsers());
  }, []);

  function handleRoleChange(userId) {
    setUser(users.find((u) => u.id === userId) || null);
  }

  function handleLogin(role) {
    const foundUser = getUsers().find((u) => u.role === role);
    if (foundUser) setUser(foundUser);
  }

  function handleLogout() {
    setUser(null);
    setActiveTab("dashboard");
  }

  if (!user) return <LoginPage onLogin={handleLogin} />;

  return (
    <div className="flex min-h-screen">
      <Sidebar
        user={user}
        onRoleChange={handleRoleChange}
        onLogout={handleLogout}
        users={users}
        onTabChange={setActiveTab}
        activeTab={activeTab}
      />

      <div className="flex-1 p-6 bg-gray-800 overflow-auto">
        {activeTab === "dashboard" && <UserDashboard user={user} />}
        {activeTab === "assignments" && <AssignmentsTab user={user} />}
      </div>
    </div>
  );
}
