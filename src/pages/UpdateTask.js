import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";
import axios from "axios";

function UpdateTask() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch task from backend
  useEffect(() => {
    axios.get(`http://localhost:8000/api/tasks/${id}/`)
      .then(res => {
        setTitle(res.data.title);
        setDesc(res.data.description);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching task:", err);
        setLoading(false);
      });
  }, [id]);

  const handleUpdate = async () => {
    try {
      await axios.put(`http://localhost:8000/api/tasks/${id}/`, {
        title,
        description: desc,
      });
      navigate("/");
    } catch (error) {
      console.error("Error updating task:", error);
      alert("Failed to update task. Try again.");
    }
  };

  if (loading) return <p className="text-center mt-10">Loading task...</p>;

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-center">✏️ Update Task</h2>

      <Input
        label="Task Title"
        placeholder="Update task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Input
        label="Task Description"
        placeholder="Update task description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />

      <div className="flex gap-3">
        <Button variant="success" onClick={handleUpdate}>Update</Button>
        <Button variant="secondary" onClick={() => navigate("/")}>Cancel</Button>
      </div>
    </div>
  );
}

export default UpdateTask;
