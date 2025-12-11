"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { TaskProvider } from "../context/TaskContext";
import { useTasks } from "../hooks/useTasks";
import { Task, FilterType } from "../types/task.types";
import {
  filterTasks,
  getUniqueCategories,
  getTaskStats,
} from "../utils/filterUtils";

// Components
import StatsCard from "../components/StatsCard";
import SearchBar from "../components/SearchBar";
import FilterButtons from "../components/FilterButtons";
import CategoryFilter from "../components/CategoryFilter";
import TaskList from "../components/TaskList";
import TaskForm from "../components/TaskForm";

// Inner component to access Context
const Dashboard = () => {
  const { tasks } = useTasks();

  // UI State
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  // Derived Data
  const filteredTasks = filterTasks(tasks, searchQuery, filter, categoryFilter);
  const categories = getUniqueCategories(tasks);
  const stats = getTaskStats(tasks);

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTask(undefined);
  };

  const handleOpenForm = () => {
    setEditingTask(undefined);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Task Manager
          </h1>

          <StatsCard {...stats} />

          <SearchBar value={searchQuery} onChange={setSearchQuery} />

          <FilterButtons currentFilter={filter} onFilterChange={setFilter} />

          <CategoryFilter
            categories={categories}
            currentCategory={categoryFilter}
            onCategoryChange={setCategoryFilter}
          />
        </div>

        <TaskList tasks={filteredTasks} onEditTask={handleEditTask} />

        <button
          onClick={handleOpenForm}
          className="fixed bottom-6 right-6 bg-blue-500 text-white p-4 rounded-full shadow-lg hover:bg-blue-600 transition-colors"
        >
          <Plus size={24} />
        </button>

        {showForm && (
          <TaskForm onClose={handleCloseForm} editTask={editingTask} />
        )}
      </div>
    </div>
  );
};

export default function Page() {
  return (
    <TaskProvider>
      <Dashboard />
    </TaskProvider>
  );
}
