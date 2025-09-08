import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";
import axios from "axios";

function CreateTask() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const navigate = useNavigate();

  const handleSave = async () => {
    if (!title.trim()) return;

    try {
      const response = await axios.post("http://localhost:8000/api/tasks/", {
        title: title,
        description: desc,
        status: "Pending",
      });
      console.log("Task saved:", response.data);
      navigate("/");
    } catch (error) {
      console.error("Error saving task:", error);
      alert("Failed to save task. Try again.");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-center">➕ Create Task</h2>

      <Input
        label="Task Title"
        placeholder="Enter task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Input
        label="Task Description"
        placeholder="Enter task description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />

      <div className="flex gap-3">
        <Button variant="success" onClick={handleSave}>Save</Button>
        <Button variant="secondary" onClick={() => navigate("/")}>Cancel</Button>
      </div>
    </div>
  );
}

export default CreateTask;
