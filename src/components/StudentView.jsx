import React, { useEffect, useState } from "react";
import { getAssignments, saveAssignments } from "../utils/storage";
import AssignmentCard from "./AssignmentCard";

export default function StudentView({ user }) {
  const [assigns, setAssigns] = useState([]);
  const [showDialog, setShowDialog] = useState(false);
  const [step, setStep] = useState(1);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [toast, setToast] = useState(null); // for notifications

  useEffect(() => setAssigns(getAssignments()), []);

  function handleConfirmClick(assignmentId) {
    setSelectedAssignment(assignmentId);
    setStep(1);
    setShowDialog(true);
  }

  function handleConfirmYes() {
    if (step === 1) {
      setStep(2);
    } else {
      // Step 2: mark as submitted
      const updated = assigns.map((a) => {
        if (a.id === selectedAssignment) {
          return { ...a, submissions: { ...a.submissions, [user.id]: true } };
        }
        return a;
      });
      saveAssignments(updated);
      setAssigns(updated);
      setShowDialog(false);
      setSelectedAssignment(null);

     
      setToast("✅ Marked as submitted successfully!");
      setTimeout(() => setToast(null), 2000); // disappears after 3s
    }
  }

  function handleCancel() {
    setShowDialog(false);
    setSelectedAssignment(null);
  }

  const myAssigns = assigns;

  return (
    <section className="space-y-4 mt-10 relative">
      <h2 className="text-xl font-bold mb-2 text-blue-600">My Assignments</h2>

      {/* Scrollable area */}
      <div className="max-h-[80vh] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
        <div className="grid gap-4">
          {myAssigns.length > 0 ? (
            myAssigns.map((a) => (
              <AssignmentCard
                key={a.id}
                a={a}
                onConfirm={handleConfirmClick}
                isStudent={true}
                submitted={!!(a.submissions && a.submissions[user.id])}
              />
            ))
          ) : (
            <div className="text-center text-gray-500 py-6">
              No assignments available.
            </div>
          )}
        </div>
      </div>

      {/* 🟢 Confirmation Modal */}
      {showDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-sm shadow-xl animate-fadeIn relative">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              {step === 1 ? "Confirm Submission" : "Final Confirmation"}
            </h3>

            <p className="text-sm text-gray-600 mb-6">
              {step === 1
                ? "Are you sure you have submitted your work to the drive link?"
                : "This will mark the assignment as submitted for you. Proceed?"}
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={handleCancel}
                className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 text-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmYes}
                className={`px-4 py-2 rounded text-white transition ${
                  step === 1
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "bg-green-600 hover:bg-green-700"
                }`}
              >
                {step === 1 ? "Yes" : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ✅ Toast Notification */}
      {toast && (
        <div className="fixed top-5 right-5 text-green-600 bg-white px-4 py-3 rounded shadow-md animate-slideIn">
          {toast}
        </div>
      )}
    </section>
  );
}
