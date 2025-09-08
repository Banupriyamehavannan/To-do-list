import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../components/Button";
import axios from "axios";

function DeleteTask() {
  const { id } = useParams(); 
  const navigate = useNavigate();

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:8000/api/tasks/${id}/`);
      console.log("Task deleted");
      navigate("/");
    } catch (error) {
      console.error("Error deleting task:", error);
      alert("Failed to delete task. Try again.");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 bg-white p-6 rounded-xl shadow-lg text-center">
      <h2 className="text-xl font-bold mb-4">⚠️ Delete Task</h2>
      <p className="mb-6">Are you sure you want to delete this task?</p>
      <div className="flex gap-4 justify-center">
        <Button variant="danger" onClick={handleDelete}>Yes, Delete</Button>
        <Button variant="secondary" onClick={() => navigate("/")}>Cancel</Button>
      </div>
    </div>
  );
}

export default DeleteTask;
