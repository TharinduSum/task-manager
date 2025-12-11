import { Task, FilterType } from "../types/task.types";

export const filterTasks = (
  tasks: Task[],
  searchQuery: string,
  filter: FilterType,
  categoryFilter: string
): Task[] => {
  return tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "completed" && task.completed) ||
      (filter === "active" && !task.completed);

    const matchesCategory =
      categoryFilter === "all" || task.category === categoryFilter;

    return matchesSearch && matchesFilter && matchesCategory;
  });
};

export const getUniqueCategories = (tasks: Task[]): string[] => {
  return ["all", ...Array.from(new Set(tasks.map((t) => t.category)))];
};

export const getTaskStats = (tasks: Task[]) => {
  return {
    total: tasks.length,
    active: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  };
};
