import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const TaskTable = () => {
  const [data, setData] = useState([]);

  const getTableData = async () => {
    try {
      const result = await axios.get("https://api.vynotcg.com/tasks");
      setData(result.data);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteData = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      // UI update
      setData(data.filter((val) => val.id !== id));

      // API delete
      await axios.delete(`https://api.vynotcg.com/tasks/${id}`);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getTableData();
  }, []);

  return (
    <table className="table table-striped">
      <thead>
        <tr>
          <th>ID</th>
          <th>TASK TITLE</th>
          <th>TASK DESCRIPTION</th>
          <th>TASK STATUS</th>
          <th>TASK PRIORITY</th>
          <th>DUE DATE</th>
          <th>DELETE</th>
          <th>EDIT</th>
        </tr>
      </thead>

      <tbody>
        {data.map((val) => (
          <tr key={val.id}>
            <td>{val.id}</td>
            <td>{val.taskTitle}</td>
            <td>{val.taskDescription}</td>
            <td>{val.taskStatus}</td>
            <td>{val.priority}</td>
            <td>{val.dueDate}</td>

            <td onClick={() => deleteData(val.id)} style={{ cursor: "pointer" }}>
              <i className="bi bi-trash3 text-danger fs-5"></i>
            </td>

            <td>
              <Link to={`/taskgo/${val.id}`}>
                <i className="bi bi-pencil-square fs-5"></i>
              </Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TaskTable;
