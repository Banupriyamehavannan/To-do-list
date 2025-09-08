import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import axios from "axios";

export default function Home() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    axios
      .get("http://localhost:8000/api/tasks/") 
      .then((res) => {
        setTasks(res.data); 
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching tasks:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="text-center mt-10">Loading tasks...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8 flex items-center justify-center gap-2">
        📌 My To-Do List
      </h1>

      {tasks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tasks.map((task, index) => (
            <div
              key={task.id || index} 
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition"
            >
              <h2 className="text-lg font-semibold text-gray-800">
                {task.title}
              </h2>
              <p className="text-gray-600 mt-2">{task.description}</p>
              <div className="mt-4 flex justify-between">
                <button
                  onClick={() => navigate(`/update/${task.id}`)}
                  className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
                >
                  Update
                </button>
                <button
                  onClick={() => navigate(`/delete/${task.id}`)}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-10 text-center">
          <p className="text-gray-600 mb-4">No tasks yet. Create one!</p>
          <button
            onClick={() => navigate("/create")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full
                       bg-blue-600 hover:bg-blue-700 text-white shadow-lg
                       focus:outline-none focus:ring-4 focus:ring-blue-300"
          >
            <Plus size={20} className="text-white" />
            Create Task
          </button>
        </div>
      )}

      <button
        onClick={() => navigate("/create")}
        aria-label="Create Task"
        title="Create Task"
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full
                   bg-blue-600 hover:bg-blue-700 text-white
                   shadow-xl flex items-center justify-center
                   focus:outline-none focus:ring-4 focus:ring-blue-300"
      >
        <Plus size={28} className="text-white" />
      </button>
    </div>
  );
}
