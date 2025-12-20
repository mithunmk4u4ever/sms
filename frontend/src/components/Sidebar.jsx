import { NavLink } from "react-router-dom";
import { useAuth } from "../context/authContext";

const Sidebar = () => {
  const { user } = useAuth();

  const menu = [
    { name: "Dashboard", path: "/admin", perm: null },
    { name: "Departments", path: "/admin/departments", perm: "manage_users" },
    { name: "Designations", path: "/admin/designations", perm: "manage_users" },
    { name: "Users", path: "/admin/users", perm: "manage_users" },
    { name: "Courses", path: "/admin/courses", perm: "manage_courses" },
    { name: "Assign Faculty", path: "/admin/assign-faculty", perm: "assign_faculty" }
  ];

  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen">
      <h1 className="text-xl font-bold p-4">Admin Panel</h1>

      {menu.map(item => {
        if (item.perm && !user.permissions.includes(item.perm)) return null;

        return (
          <NavLink
            key={item.name}
            to={item.path}
            className="block px-4 py-2 hover:bg-gray-700"
          >
            {item.name}
          </NavLink>
        );
      })}
    </div>
  );
};

export default Sidebar;
