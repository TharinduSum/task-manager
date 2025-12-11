import React, { useState } from "react";
import { X } from "lucide-react";
import { Task, Priority } from "../types/task.types";
import { useTasks } from "../hooks/useTasks";

interface TaskFormProps {
  onClose: () => void;
  editTask?: Task;
}

const TaskForm: React.FC<TaskFormProps> = ({ onClose, editTask }) => {
  const { addTask, updateTask } = useTasks();
  const [formData, setFormData] = useState({
    title: editTask?.title || "",
    description: editTask?.description || "",
    category: editTask?.category || "Work",
    priority: editTask?.priority || ("medium" as Priority),
    dueDate: editTask?.dueDate || "",
    completed: editTask?.completed || false,
  });

  const handleSubmit = () => {
    if (!formData.title.trim()) return;

    if (editTask) {
      updateTask(editTask.id, formData);
    } else {
      addTask(formData);
    }
    onClose();
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">
            {editTask ? "Edit Task" : "New Task"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
              >
                <option>Work</option>
                <option>Personal</option>
                <option>Shopping</option>
                <option>Health</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Priority</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Due Date</label>
            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button
              onClick={handleSubmit}
              className="flex-1 bg-blue-500 text-white rounded px-4 py-2 hover:bg-blue-600"
            >
              {editTask ? "Update" : "Create"}
            </button>
            <button
              onClick={onClose}
              className="flex-1 border rounded px-4 py-2 hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskForm;
