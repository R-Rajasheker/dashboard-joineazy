import React from 'react'
import StudentView from './StudentView';
import AdminView from './AdminView';

export default function AssignmentsTab({ user }) {
  return (
    <div className="max-w-6xl mx-auto">
      
      {/* Student and Admin View switch */}
      {user.role === 'student' ? (
        <StudentView user={user} />
      ) : (
        <AdminView user={user} />
      )}
    </div>
  )
}
