import { useState, useEffect } from 'react';
import API from '../api/client';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);

  // ✅ FETCH TASKS
  useEffect(() => {
    const loadTasks = async () => {
      try {
        console.log("FETCHING TASKS...");

        const res = await API.get('/tasks');

        console.log("TASKS RECEIVED:", res.data);

        setTasks(res.data);
      } catch (err) {
        console.log(
          "TASK FETCH ERROR:",
          err.response?.data || err.message
        );
      }
    };

    loadTasks();
  }, []);

  // ✅ ADD TASK
  const addTask = async (text) => {
    try {
      const res = await API.post('/tasks', { text });

      console.log("TASK ADDED:", res.data);

      setTasks((prev) => [res.data, ...prev]);
    } catch (err) {
      console.log(
        "ADD TASK ERROR:",
        err.response?.data || err.message
      );
    }
  };

  // ✅ DELETE TASK
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);

      console.log("TASK DELETED:", id);

      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      console.log(
        "DELETE ERROR:",
        err.response?.data || err.message
      );
    }
  };

  return { tasks, addTask, deleteTask };
};