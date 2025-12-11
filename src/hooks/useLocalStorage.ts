import { useEffect } from "react";
import { Task } from "../types/task.types";

// Helper hook to handle storage logic
export const useLocalStorage = (
  tasks: Task[],
  dispatch: React.Dispatch<any>
) => {
  // Load from memory on mount
  useEffect(() => {
    // Note: Using sessionStorage as per original code, though localStorage is often preferred
    const stored = sessionStorage.getItem("tasks");
    if (stored) {
      dispatch({ type: "SET_TASKS", payload: JSON.parse(stored) });
    }
  }, [dispatch]);

  // Save to memory when tasks change
  useEffect(() => {
    if (tasks.length > 0 || sessionStorage.getItem("tasks")) {
      sessionStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks]);
};
