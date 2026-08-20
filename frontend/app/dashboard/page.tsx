"use client";

import { useEffect, useMemo, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

type Task = {
  id: number;
  title: string;
  description: string;
  status: string;
  priority: string;
  dueDate: string;
};

type GuestUser = {
  name: string;
  isGuest: boolean;
};

const API_URL = "https://task-management-system-wa9h.onrender.com";

const STATUS_OPTIONS = ["Pending", "In Progress", "Completed"];
const PRIORITY_OPTIONS = ["Low", "Medium", "High"];

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [creating, setCreating] = useState(false);
  const [updating, setUpdating] = useState(false);

  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");

  const [guestName, setGuestName] = useState("Guest");

  // =========================
  // LOAD GUEST USER
  // =========================

  useEffect(() => {
    const savedUser = localStorage.getItem("guestUser");

    if (savedUser) {
      try {
        const user: GuestUser = JSON.parse(savedUser);

        if (user.name) {
          setGuestName(user.name);
        }
      } catch (error) {
        console.error("Guest user error:", error);
      }
    }
  }, []);

  // =========================
  // GET TASKS
  // =========================

  const fetchTasks = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/tasks`, {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Failed to fetch tasks");
      }

      const data = await response.json();

      setTasks(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Fetch tasks error:", error);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // =========================
  // RESET FORM
  // =========================

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setStatus("Pending");
    setPriority("Medium");
    setDueDate("");
    setEditingTask(null);
  };

  // =========================
  // OPEN CREATE FORM
  // =========================

  const openCreateForm = () => {
    resetForm();
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // CREATE TASK
  // =========================

  const createTask = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Please enter task title");
      return;
    }

    try {
      setCreating(true);

      const response = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          status,
          priority,
          dueDate,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create task");
      }

      await fetchTasks();

      resetForm();
      setShowForm(false);

      alert("Task created successfully!");
    } catch (error) {
      console.error("Create task error:", error);
      alert("Failed to create task");
    } finally {
      setCreating(false);
    }
  };

  // =========================
  // START EDIT
  // =========================

  const startEdit = (task: Task) => {
    setEditingTask(task);

    setTitle(task.title);
    setDescription(task.description || "");
    setStatus(task.status || "Pending");
    setPriority(task.priority || "Medium");
    setDueDate(task.dueDate || "");

    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // UPDATE TASK
  // =========================

  const updateTask = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!editingTask) return;

    if (!title.trim()) {
      alert("Please enter task title");
      return;
    }

    try {
      setUpdating(true);

      const response = await fetch(
        `${API_URL}/tasks/${editingTask.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: title.trim(),
            description: description.trim(),
            status,
            priority,
            dueDate,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update task");
      }

      await fetchTasks();

      resetForm();
      setShowForm(false);

      alert("Task updated successfully!");
    } catch (error) {
      console.error("Update task error:", error);
      alert("Failed to update task");
    } finally {
      setUpdating(false);
    }
  };

  // =========================
  // DELETE TASK
  // =========================

  const deleteTask = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/tasks/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete task");
      }

      await fetchTasks();

      alert("Task deleted successfully!");
    } catch (error) {
      console.error("Delete task error:", error);
      alert("Failed to delete task");
    }
  };

  // =========================
  // CHANGE STATUS
  // =========================

  const changeStatus = async (
    id: number,
    newStatus: string
  ) => {
    try {
      const response = await fetch(
        `${API_URL}/tasks/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to change status");
      }

      await fetchTasks();
    } catch (error) {
      console.error("Status change error:", error);
      alert("Failed to change status");
    }
  };

  // =========================
  // CANCEL FORM
  // =========================

  const cancelForm = () => {
    resetForm();
    setShowForm(false);
  };

  // =========================
  // LOGOUT
  // =========================

  const logout = () => {
    localStorage.removeItem("guestUser");
    window.location.href = "/";
  };

  // =========================
  // STATISTICS
  // =========================

  const statistics = useMemo(() => {
    return {
      total: tasks.length,

      pending: tasks.filter(
        (task) => task.status === "Pending"
      ).length,

      progress: tasks.filter(
        (task) => task.status === "In Progress"
      ).length,

      completed: tasks.filter(
        (task) => task.status === "Completed"
      ).length,
    };
  }, [tasks]);

  return (
    <main className="min-h-screen bg-[#f7f7f7] text-[#171717] transition-colors dark:bg-[#0d0d0d] dark:text-white">

      {/* ================= HEADER ================= */}

      <header className="sticky top-0 z-40 border-b border-gray-200/80 bg-white/90 backdrop-blur-xl dark:border-gray-800 dark:bg-[#0d0d0d]/90">

        <div className="mx-auto flex min-h-[68px] max-w-[1180px] items-center justify-between gap-4 px-4 sm:px-6">

          {/* LOGO */}

          <div className="min-w-0">

            <h1 className="text-lg font-bold tracking-tight sm:text-xl">
              TaskFlow
            </h1>

            <p className="hidden text-[11px] text-gray-500 sm:block">
              Manage your work and stay organized
            </p>

          </div>

          {/* HEADER ACTIONS */}

          <div className="flex items-center gap-2 sm:gap-3">

            <ThemeToggle />

            <button
              type="button"
              onClick={fetchTasks}
              disabled={loading}
              className="hidden rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50 sm:block dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
            >
              {loading ? "Refreshing..." : "Refresh"}
            </button>

            {/* PROFILE */}

            <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-white py-1 pl-1 pr-3 dark:border-gray-700 dark:bg-gray-900">

              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#171717] text-xs font-semibold text-white">
                {guestName.charAt(0).toUpperCase()}
              </div>

              <span className="hidden text-xs font-medium sm:block">
                {guestName}
              </span>

            </div>

            <button
              type="button"
              onClick={logout}
              className="rounded-full border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-700 transition hover:bg-gray-50 sm:px-4 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
            >
              Logout
            </button>

          </div>

        </div>

      </header>

      {/* ================= MAIN ================= */}

      <div className="mx-auto max-w-[1180px] px-4 py-7 sm:px-6 sm:py-9">

        {/* WELCOME */}

        <section className="mb-7">

          <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
            Dashboard
          </p>

          <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            Welcome back, {guestName} 👋
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
            Here&apos;s an overview of your tasks and current progress.
          </p>

        </section>

        {/* ================= STATISTICS ================= */}

        <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">

          <StatCard
            title="Total Tasks"
            value={statistics.total}
            description="All your tasks"
            icon="◉"
          />

          <StatCard
            title="Pending"
            value={statistics.pending}
            description="Tasks waiting"
            icon="○"
          />

          <StatCard
            title="In Progress"
            value={statistics.progress}
            description="Currently working"
            icon="◌"
          />

          <StatCard
            title="Completed"
            value={statistics.completed}
            description="Finished tasks"
            icon="✓"
          />

        </section>

        {/* ================= TASK SECTION ================= */}

        <section className="mt-9">

          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

            <div>

              <h2 className="text-xl font-bold tracking-tight">
                Your Tasks
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Create, update and manage your tasks.
              </p>

            </div>

            <button
              type="button"
              onClick={() => {
                if (showForm) {
                  cancelForm();
                } else {
                  openCreateForm();
                }
              }}
              className="w-full rounded-full bg-[#171717] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-black active:scale-[0.98] sm:w-auto dark:bg-white dark:text-[#171717] dark:hover:bg-gray-100"
            >
              {showForm ? "Close Form" : "+ Add Task"}
            </button>

          </div>

          {/* ================= FORM ================= */}

          {showForm && (
            <form
              onSubmit={
                editingTask
                  ? updateTask
                  : createTask
              }
              className="mb-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-[#171717] sm:p-6"
            >

              <div className="mb-6">

                <h3 className="text-lg font-semibold">
                  {editingTask
                    ? "Edit Task"
                    : "Create New Task"}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {editingTask
                    ? "Update your task details below."
                    : "Add a new task to your workflow."}
                </p>

              </div>

              {/* TITLE */}

              <div className="mb-5">

                <label className="mb-2 block text-xs font-semibold">
                  Task Title
                </label>

                <input
                  type="text"
                  value={title}
                  onChange={(e) =>
                    setTitle(e.target.value)
                  }
                  placeholder="Enter task title"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#171717] focus:ring-2 focus:ring-gray-100 dark:border-gray-700 dark:bg-[#111111] dark:text-white dark:focus:border-white dark:focus:ring-gray-800"
                />

              </div>

              {/* DESCRIPTION */}

              <div className="mb-5">

                <label className="mb-2 block text-xs font-semibold">
                  Description
                </label>

                <textarea
                  value={description}
                  onChange={(e) =>
                    setDescription(e.target.value)
                  }
                  placeholder="Enter task description"
                  rows={4}
                  className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#171717] focus:ring-2 focus:ring-gray-100 dark:border-gray-700 dark:bg-[#111111] dark:text-white dark:focus:border-white dark:focus:ring-gray-800"
                />

              </div>

              {/* OPTIONS */}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                <FormSelect
                  label="Status"
                  value={status}
                  options={STATUS_OPTIONS}
                  onChange={setStatus}
                />

                <FormSelect
                  label="Priority"
                  value={priority}
                  options={PRIORITY_OPTIONS}
                  onChange={setPriority}
                />

                <div>

                  <label className="mb-2 block text-xs font-semibold">
                    Due Date
                  </label>

                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) =>
                      setDueDate(e.target.value)
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#171717] focus:ring-2 focus:ring-gray-100 dark:border-gray-700 dark:bg-[#111111] dark:text-white"
                  />

                </div>

              </div>

              {/* FORM BUTTONS */}

              <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row">

                <button
                  type="button"
                  onClick={cancelForm}
                  disabled={creating || updating}
                  className="rounded-full border border-gray-200 bg-white px-6 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50 dark:border-gray-700 dark:bg-[#111111] dark:text-gray-200 dark:hover:bg-gray-900"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={creating || updating}
                  className="rounded-full bg-[#171717] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-black disabled:opacity-50 dark:bg-white dark:text-[#171717] dark:hover:bg-gray-100"
                >
                  {creating
                    ? "Creating..."
                    : updating
                    ? "Updating..."
                    : editingTask
                    ? "Update Task"
                    : "Create Task"}
                </button>

              </div>

            </form>
          )}

          {/* ================= TASK LIST ================= */}

          {loading ? (
            <LoadingState />
          ) : tasks.length === 0 ? (
            <EmptyState onAddTask={openCreateForm} />
          ) : (
            <div className="space-y-3 sm:space-y-4">

              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={startEdit}
                  onDelete={deleteTask}
                  onStatusChange={changeStatus}
                />
              ))}

            </div>
          )}

        </section>

      </div>
    </main>
  );
}

/* =====================================================
   STAT CARD
===================================================== */

function StatCard({
  title,
  value,
  description,
  icon,
}: {
  title: string;
  value: number;
  description: string;
  icon: string;
}) {
  return (
    <div className="group rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-gray-800 dark:bg-[#171717] sm:p-5">

      <div className="flex items-start justify-between">

        <p className="text-xs font-medium text-gray-500 sm:text-sm">
          {title}
        </p>

        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gray-100 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-300">
          {icon}
        </span>

      </div>

      <p className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
        {value}
      </p>

      <p className="mt-1 text-[10px] text-gray-400 sm:text-xs">
        {description}
      </p>

    </div>
  );
}

/* =====================================================
   FORM SELECT
===================================================== */

function FormSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <div>

      <label className="mb-2 block text-xs font-semibold">
        {label}
      </label>

      <select
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#171717] focus:ring-2 focus:ring-gray-100 dark:border-gray-700 dark:bg-[#111111] dark:text-white"
      >
        {options.map((option) => (
          <option
            key={option}
            value={option}
          >
            {option}
          </option>
        ))}
      </select>

    </div>
  );
}

/* =====================================================
   TASK CARD
===================================================== */

function TaskCard({
  task,
  onEdit,
  onDelete,
  onStatusChange,
}: {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onStatusChange: (
    id: number,
    status: string
  ) => void;
}) {
  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-gray-800 dark:bg-[#171717] sm:p-5">

      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">

        {/* LEFT */}

        <div className="min-w-0 flex-1">

          <div className="flex flex-wrap items-center gap-2">

            <h3 className="break-words text-base font-semibold sm:text-lg">
              {task.title}
            </h3>

            <StatusBadge status={task.status} />

            <PriorityBadge priority={task.priority} />

          </div>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            {task.description || "No description"}
          </p>

          {/* STATUS */}

          <div className="mt-4">

            <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
              Status
            </p>

            <div className="flex flex-wrap gap-2">

              {STATUS_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() =>
                    onStatusChange(
                      task.id,
                      option
                    )
                  }
                  className={`rounded-full border px-3 py-1.5 text-[11px] font-medium transition ${
                    task.status === option
                      ? "border-[#171717] bg-[#171717] text-white dark:border-white dark:bg-white dark:text-[#171717]"
                      : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:bg-[#111111] dark:text-gray-300 dark:hover:bg-gray-900"
                  }`}
                >
                  {option}
                </button>
              ))}

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="flex flex-col gap-4 border-t border-gray-100 pt-4 lg:min-w-[200px] lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0 dark:border-gray-800">

          <div>

            <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
              Due Date
            </p>

            <p className="mt-1 text-sm font-semibold">
              {formatDate(task.dueDate)}
            </p>

          </div>

          <div className="flex gap-2">

            <button
              type="button"
              onClick={() => onEdit(task)}
              className="flex-1 rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-medium transition hover:bg-gray-50 dark:border-gray-700 dark:bg-[#111111] dark:text-gray-200 dark:hover:bg-gray-900"
            >
              Edit
            </button>

            <button
              type="button"
              onClick={() => onDelete(task.id)}
              className="flex-1 rounded-full border border-red-200 bg-white px-4 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50 dark:border-red-900 dark:bg-[#111111] dark:hover:bg-red-950"
            >
              Delete
            </button>

          </div>

        </div>

      </div>

    </article>
  );
}

/* =====================================================
   STATUS BADGE
===================================================== */

function StatusBadge({
  status,
}: {
  status: string;
}) {
  const className =
    status === "Completed"
      ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
      : status === "In Progress"
      ? "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
      : "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300";

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${className}`}
    >
      {status}
    </span>
  );
}

/* =====================================================
   PRIORITY BADGE
===================================================== */

function PriorityBadge({
  priority,
}: {
  priority: string;
}) {
  const className =
    priority === "High"
      ? "bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-300"
      : priority === "Low"
      ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
      : "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300";

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${className}`}
    >
      {priority}
    </span>
  );
}

/* =====================================================
   LOADING
===================================================== */

function LoadingState() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center shadow-sm dark:border-gray-800 dark:bg-[#171717]">

      <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-gray-200 border-t-[#171717] dark:border-gray-700 dark:border-t-white" />

      <p className="mt-4 text-sm text-gray-500">
        Loading tasks...
      </p>

    </div>
  );
}

/* =====================================================
   EMPTY STATE
===================================================== */

function EmptyState({
  onAddTask,
}: {
  onAddTask: () => void;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-14 text-center dark:border-gray-700 dark:bg-[#171717]">

      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-lg dark:bg-gray-800">
        ✓
      </div>

      <h3 className="mt-4 text-lg font-semibold">
        No tasks yet
      </h3>

      <p className="mt-2 text-sm text-gray-500">
        Create your first task to get started.
      </p>

      <button
        type="button"
        onClick={onAddTask}
        className="mt-5 rounded-full bg-[#171717] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-black dark:bg-white dark:text-[#171717] dark:hover:bg-gray-100"
      >
        + Add Task
      </button>

    </div>
  );
}

/* =====================================================
   DATE FORMAT
===================================================== */

function formatDate(date: string) {
  if (!date) {
    return "No date";
  }

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return parsedDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}