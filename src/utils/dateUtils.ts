import { Task } from "../types/task.types";

export const isTaskOverdue = (task: Task): boolean => {
  return Boolean(
    task.dueDate && new Date(task.dueDate) < new Date() && !task.completed
  );
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString();
};
