import React, { useEffect, useState } from "react";
import { getAssignments, saveAssignments, getUsers } from "../utils/storage";
import AssignmentCard from "./AssignmentCard";

export default function AdminView({ user }) {
  const [assigns, setAssigns] = useState([]);
  const [title, setTitle] = useState("");
  const [due, setDue] = useState("");
  const [drive, setDrive] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState("all"); // current filter

  useEffect(() => {
    const loadAssignments = () => setAssigns(getAssignments());
    loadAssignments();

    const handleStorageChange = (event) => {
      if (event.key === "joineazy_assignments_v1") loadAssignments();
    };
    window.addEventListener("storage", handleStorageChange);

    const interval = setInterval(loadAssignments, 2000);
    window.addEventListener("focus", loadAssignments);

    return () => {
      clearInterval(interval);
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("focus", loadAssignments);
    };
  }, []);

  function createAssignment(e) {
    e.preventDefault();
    if (!title) return alert("Title required");

    const newA = {
      id: "a" + Date.now(),
      title,
      dueDate: due || "No date set",
      driveLink: drive,
      createdBy: user.id,
      submissions: {},
    };

    const updated = [newA, ...assigns];
    saveAssignments(updated);
    setAssigns(updated);
    setTitle("");
    setDue("");
    setDrive("");
    setShowModal(false);
  }

  const users = getUsers().filter((u) => u.role === "student");

  // ✅ Compute filtered assignments
  const filteredAssignments = assigns.filter((a) => {
    const total = users.length || 1;
    const submittedCount = users.reduce(
      (s, u) => s + (a.submissions && a.submissions[u.id] ? 1 : 0),
      0
    );
    const pct = Math.round((submittedCount / total) * 100);

    if (filter === "completed") return pct === 100;
    if (filter === "inprogress") return pct > 0 && pct < 100;
    if (filter === "notstarted") return pct === 0;
    return true;
  });

  // ✅ Helper for active filter button styles
  const filterButtonClass = (name, color) =>
    `px-3 py-2 rounded-md text-sm font-medium transition border ${
      filter === name
        ? `bg-${color}-600 text-white border-${color}-600`
        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
    }`;

  return (
    <div className="space-y-6 mt-10 p-2">
    <h1 className="text-xl font-bold mb-2 text-white">Manage Assignments</h1>
      {/* Header Section */}
      <div className="flex flex-wrap justify-between items-center gap-3">
      
        

        {/*  Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter("all")}
            className={filterButtonClass("all", "blue")}
          >
             All
          </button>

          <button
            onClick={() => setFilter("completed")}
            className={filterButtonClass("completed", "green")}
          >
             Completed
          </button>
          <button
            onClick={() => setFilter("inprogress")}
            className={filterButtonClass("inprogress", "yellow")}
          >
             In Progress
          </button>
          
          <button
            onClick={() => setFilter("notstarted")}
            className={filterButtonClass("notstarted", "red")}
          >
           Not Started
          </button>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-400 transition"
        >
           Create Assignment
        </button>
      </div>

      {/* Scrollable Assignment List */}
      <div className="max-h-[75vh] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
      
        <div className="grid gap-4">
          {filteredAssignments.length > 0 ? (
            filteredAssignments.map((a) => {
              const total = users.length || 1;
              const submittedCount = users.reduce(
                (s, u) => s + (a.submissions && a.submissions[u.id] ? 1 : 0),
                0
              );
              const pct = Math.round((submittedCount / total) * 100);

              return (
                <div
                  key={a.id}
                  className={`space-y-3 rounded-lg shadow-sm hover:shadow-lg transition ${
                    pct === 0
                      ? "bg-red-400"
                      : pct === 100
                      ? "bg-green-200"
                      : "bg-orange-200"
                  }`}
                >
                  <div className="p-4">
                    <AssignmentCard a={a} submitted={false} />

                    <div className="mt-4">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">
                          Submission Progress
                        </span>
                        <span className="text-sm font-semibold text-gray-800">
                          {submittedCount}/{total}
                        </span>
                      </div>

                      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div
                          style={{
                            width: pct + "%",
                            backgroundColor:
                              pct === 100
                                ? "#16a34a"
                                : pct >= 50
                                ? "#3b82f6"
                                : "#f59e0b",
                          }}
                          className="h-2 rounded-full transition-all duration-500"
                        ></div>
                      </div>

                      <div className="text-xs text-gray-500 mt-1">
                        {pct === 100
                          ? "All students submitted "
                          : pct >= 50
                          ? "More than half completed "
                          : "Waiting for submissions..."}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center text-gray-500 py-6">
              No assignments found for this filter.
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">

        
          <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg relative animate-fadeIn">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
            >
              ✕
            </button>
            <h2 className="text-lg font-semibold mb-4 text-gray-700">
              Create New Assignment
            </h2>

            
            <form onSubmit={createAssignment} className="space-y-4">
              <div>
                <label className="text-sm block mb-1">Title</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="text-sm block mb-1">Due Date</label>
                <input
                  type="date"
                  value={due}
                  onChange={(e) => setDue(e.target.value)}
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="text-sm block mb-1">Drive Link</label>
                <input
                  value={drive}
                  onChange={(e) => setDrive(e.target.value)}
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border rounded text-gray-600 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
