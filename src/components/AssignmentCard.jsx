import React from "react";

export default function AssignmentCard({
  a,
  onConfirm,
  isStudent = false,
  submitted = false,
}) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <h3 className="font-semibold text-gray-800">{a.title}</h3>
        <div className="text-sm text-gray-500 mt-1">
          Due:{" "}
          <span
            className={`font-medium ${
              a.dueDate === "No date set" ? "text-gray-400" : "text-gray-700"
            }`}
          >
            {a.dueDate}
          </span>
        </div>

        {a.driveLink && (
          <a
            className="inline-block text-sm text-blue-600 mt-1 hover:underline"
            href={a.driveLink}
            target="_blank"
            rel="noreferrer"
          >
             Submission Drive Link
          </a>
        )}
      </div>

      <div className="flex items-center gap-3">
        {isStudent ? (
          <button
            onClick={() => onConfirm(a.id)}
            disabled={submitted}
            className={`px-3 py-2 rounded text-white text-sm transition ${
              submitted
                ? "bg-green-500 cursor-default"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            {submitted ? " Submitted" : "Confirm Submission"}
          </button>
        ) : (
          <div
            className={`text-sm font-medium ${
              submitted ? "text-green-600" : "text-red-500"
            }`}
          >
           
          </div>
        )}
      </div>
    </div>
  );
}
