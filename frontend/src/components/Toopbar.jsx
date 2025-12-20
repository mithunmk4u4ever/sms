import { useAuth } from "../context/authContext";

const Topbar = () => {
  const { user, logout } = useAuth();

  return (
    <div className="flex justify-between items-center bg-white p-4 shadow">
      <h2 className="font-semibold">Welcome, {user.name}</h2>
      <button
        onClick={logout}
        className="bg-red-500 text-white px-4 py-1 rounded"
      >
        Logout
      </button>
    </div>
  );
};

export default Topbar;
