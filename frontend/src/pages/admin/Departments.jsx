import { useEffect, useState } from "react";
import api from "../../services/api";

const Departments = () => {
  const [departments, setDepartments] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    api.get("/departments").then(res => setDepartments(res.data));
  }, []);

  const addDepartment = async () => {
    await api.post("/departments", { name });
    setName("");
    const res = await api.get("/departments");
    setDepartments(res.data);
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Departments</h2>

      <div className="flex gap-2 mb-4">
        <input
          className="border p-2"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Department name"
        />
        <button
          onClick={addDepartment}
          className="bg-blue-600 text-white px-4"
        >
          Add
        </button>
      </div>

      <ul className="bg-white p-4 rounded shadow">
        {departments.map(d => (
          <li key={d._id} className="border-b py-2">{d.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default Departments;
