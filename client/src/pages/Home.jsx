import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const Home = () => {
  const { token, logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTasks = async () => {
    const res = await axios.get(
      "https://your-backend.vercel.app/tasks",
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const createTask = async () => {
    await axios.post(
      "https://your-backend.vercel.app/tasks",
      { title },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    setTitle("");
    fetchTasks();
  };

  return (
    <div className="p-10">
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Task Dashboard</h1>
        <button onClick={logout} className="bg-red-500 text-white px-4 py-2">
          Logout
        </button>
      </div>

      <div className="mb-4">
        <input
          className="border p-2 mr-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New Task"
        />
        <button
          onClick={createTask}
          className="bg-green-500 text-white px-4 py-2"
        >
          Add
        </button>
      </div>

      {tasks.map((task) => (
        <div key={task._id} className="border p-3 mb-2">
          {task.title}
        </div>
      ))}
    </div>
  );
};

export default Home;
