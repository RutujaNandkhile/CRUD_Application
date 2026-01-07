import React, { useEffect, useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskTable from "../components/TaskTable";
import { getTasks } from "../services/api";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);

  const fetchTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="container mt-4">
      <TaskForm
        selectedTask={selectedTask}
        refreshTasks={fetchTasks}
        clearSelection={() => setSelectedTask(null)}
      />

      <TaskTable
        tasks={tasks}
        onEdit={setSelectedTask}
        refreshTasks={fetchTasks}
      />
    </div>
  );
};

export default Tasks;
