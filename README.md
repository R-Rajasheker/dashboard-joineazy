# Joineazy — Assignment Dashboard (Frontend Intern Task)

Minimal React + Vite + Tailwind starter implementing the required features for Joineazy Internship Task-1.

## What is included
- Role switcher (simulate student or admin)
- Student view: confirm submission flow (double confirmation)
- Admin view: create assignments, view per-assignment submission progress bars
- Mock data persisted to `localStorage`

## How to run (in ZIP)
1. Unzip the project.
2. In project folder, run:
   ```bash
   npm install
   npm run dev
   ```
3. Open the printed local URL (usually http://localhost:5173).

## Folder structure
```
/src
  /components
    AdminView.jsx
    AssignmentCard.jsx
    Dashboard.jsx
    StudentView.jsx
    LoginPage.jsx
    Sidebar.jsx
    AssignmentsTab.jsx

  /data
    mockData.js
  /utils
    storage.js
  main.jsx
  index.css
index.html
package.json
tailwind.config.cjs
postcss.config.cjs
vite.config.js
```

## Notes for submission
- Update `mockData.js` with your name and any other details if required.
-

