import React, { createContext, useReducer } from "react";
import { TaskContextType, Task } from "../types/task.types";
import { taskReducer } from "../reducers/taskReducer";
import { useLocalStorage } from "../hooks/useLocalStorage";

export const TaskContext = createContext<TaskContextType | undefined>(
  undefined
);

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [tasks, dispatch] = useReducer(taskReducer, []);

  // Use the custom hook for storage logic
  useLocalStorage(tasks, dispatch);

  const addTask = (task: Omit<Task, "id" | "createdAt">) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: "ADD_TASK", payload: newTask });
  };

  const updateTask = (id: string, task: Partial<Task>) => {
    dispatch({ type: "UPDATE_TASK", payload: { id, task } });
  };

  const deleteTask = (id: string) => {
    dispatch({ type: "DELETE_TASK", payload: id });
  };

  const toggleComplete = (id: string) => {
    dispatch({ type: "TOGGLE_COMPLETE", payload: id });
  };

  return (
    <TaskContext.Provider
      value={{ tasks, addTask, updateTask, deleteTask, toggleComplete }}
    >
      {children}
    </TaskContext.Provider>
  );
};
