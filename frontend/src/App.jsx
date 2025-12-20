import { BrowserRouter,Routes, Route } from "react-router-dom";
import Departments from "./pages/admin/Departments";
import Dashboard from "./pages/admin/Dashboard";
import ProtectedRoute from "./components/protectedRoute";
import Users from "./pages/admin/Designations";
import AssignFaculty from "./pages/admin/AssignFaculty";
import Designations from "./pages/admin/Designations";
// import Dashboard from "./pages/admin/Dashboard";
// import Departments from "./pages/admin/Departments";
// import Designations from "./pages/admin/Designations";
// import Users from "./pages/admin/Users";
// import AssignFaculty from "./pages/admin/AssignFaculty";
// import ProtectedRoute from "./components/protectedRoute";

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      >
        <Route index element={<div>Admin Home</div>} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/designations" element={<Designations />} />
        <Route path="/users" element={<Users />} />
        <Route path="/assign-faculty" element={<AssignFaculty />} />
      </Route>
    </Routes>
    </BrowserRouter>
  );
}

export default App;
