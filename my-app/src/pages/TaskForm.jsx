import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const TaskForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState({
    taskTitle: "",
    taskDescription: "",
    taskStatus: "",
    priority: "",
    dueDate: ""
  });

  // 🔹 Fetch existing task
  const getTaskData = async () => {
    try {
      const res = await axios.get(
        `https://api.vynotcg.com/tasks/${id}`
      );

      setData({
        taskTitle: res.data.taskTitle || "",
        taskDescription: res.data.taskDescription || "",
        taskStatus: res.data.taskStatus || "",
        priority: res.data.priority || "",
        dueDate: res.data.dueDate || ""
      });
    } catch (error) {
      toast.error("Failed to load task ❌");
    }
  };

  // 🔹 Handle input change
  const updateHandler = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // 🔹 Submit update
  const submitHandler = async (e) => {
    e.preventDefault();

    // Validation
    if (
      !data.taskTitle ||
      !data.taskDescription ||
      !data.taskStatus ||
      !data.priority ||
      !data.dueDate
    ) {
      toast.error("All fields are mandatory ❌");
      return;
    }

    try {
      await axios.patch(
        `https://api.vynotcg.com/tasks/${id}`,
        data
      );

      toast.success("Task updated successfully ✅");

      // Optional redirect after update
      setTimeout(() => {
        navigate("/tasks");
      }, 1500);

    } catch (error) {
      toast.error("Update failed ❌");
    }
  };

  useEffect(() => {
    if (id) {
      getTaskData();
    }
  }, [id]);

  return (
    <form onSubmit={submitHandler} className="container mt-5">
      <div className="card shadow p-4">
        <h4 className="mb-4 text-center">Update Task</h4>

        <div className="mb-3">
          <label className="form-label">Title</label>
          <input
            type="text"
            name="taskTitle"
            className="form-control"
            value={data.taskTitle}
            onChange={updateHandler}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <input
            type="text"
            name="taskDescription"
            className="form-control"
            value={data.taskDescription}
            onChange={updateHandler}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Status</label>
          <select
            name="taskStatus"
            className="form-control"
            value={data.taskStatus}
            onChange={updateHandler}
          >
            <option value="">Select status</option>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Priority</label>
          <select
            name="priority"
            className="form-control"
            value={data.priority}
            onChange={updateHandler}
          >
            <option value="">Select priority</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Due Date</label>
          <input
            type="date"
            name="dueDate"
            className="form-control"
            value={data.dueDate}
            onChange={updateHandler}
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Update Task
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
