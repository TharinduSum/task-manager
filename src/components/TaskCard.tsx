import React from "react";
import { Edit2, Trash2, Check, Calendar, AlertCircle } from "lucide-react";
import { Task, Priority } from "../types/task.types";
import { useTasks } from "../hooks/useTasks";
import { isTaskOverdue, formatDate } from "../utils/dateUtils";

interface TaskCardProps {
  task: Task;
  onEdit: () => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit }) => {
  const { deleteTask, toggleComplete } = useTasks();

  const priorityColors: Record<Priority, string> = {
    low: "bg-green-100 text-green-800",
    medium: "bg-yellow-100 text-yellow-800",
    high: "bg-red-100 text-red-800",
  };

  const isOverdue = isTaskOverdue(task);

  return (
    <div
      className={`border rounded-lg p-4 ${
        task.completed ? "bg-gray-50" : "bg-white"
      }`}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-start gap-3 flex-1">
          <button
            onClick={() => toggleComplete(task.id)}
            className={`mt-1 w-5 h-5 rounded border-2 flex items-center justify-center
              ${
                task.completed
                  ? "bg-blue-500 border-blue-500"
                  : "border-gray-300"
              }`}
          >
            {task.completed && <Check size={14} className="text-white" />}
          </button>
          <div className="flex-1">
            <h3
              className={`font-semibold ${
                task.completed ? "line-through text-gray-500" : ""
              }`}
            >
              {task.title}
            </h3>
            {task.description && (
              <p className="text-sm text-gray-600 mt-1">{task.description}</p>
            )}
          </div>
        </div>

        <div className="flex gap-1">
          <button onClick={onEdit} className="p-1 hover:bg-gray-100 rounded">
            <Edit2 size={16} className="text-gray-600" />
          </button>
          <button
            onClick={() => deleteTask(task.id)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <Trash2 size={16} className="text-red-500" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-3">
        <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded">
          {task.category}
        </span>
        <span
          className={`text-xs px-2 py-1 rounded ${
            priorityColors[task.priority]
          }`}
        >
          {task.priority}
        </span>
        {task.dueDate && (
          <span
            className={`text-xs px-2 py-1 rounded flex items-center gap-1
            ${
              isOverdue
                ? "bg-red-100 text-red-800"
                : "bg-gray-100 text-gray-800"
            }`}
          >
            <Calendar size={12} />
            {formatDate(task.dueDate)}
            {isOverdue && <AlertCircle size={12} />}
          </span>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
