import { Task, TaskAction } from "../types/task.types";

export const taskReducer = (state: Task[], action: TaskAction): Task[] => {
  switch (action.type) {
    case "SET_TASKS":
      return action.payload;
    case "ADD_TASK":
      return [...state, action.payload];
    case "UPDATE_TASK":
      return state.map((t) =>
        t.id === action.payload.id ? { ...t, ...action.payload.task } : t
      );
    case "DELETE_TASK":
      return state.filter((t) => t.id !== action.payload);
    case "TOGGLE_COMPLETE":
      return state.map((t) =>
        t.id === action.payload ? { ...t, completed: !t.completed } : t
      );
    default:
      return state;
  }
};
