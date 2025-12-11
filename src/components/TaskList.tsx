import React from "react";
import { Task } from "../types/task.types";
import TaskCard from "./TaskCard";

interface TaskListProps {
  tasks: Task[];
  onEditTask: (task: Task) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onEditTask }) => {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg">
        <p className="text-gray-500">No tasks found. Create your first task!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 mb-6">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onEdit={() => onEditTask(task)} />
      ))}
    </div>
  );
};

export default TaskList;
