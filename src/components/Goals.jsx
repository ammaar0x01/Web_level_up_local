// src/components/Goals.jsx
// @ts-nocheck
import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  Edit3,
  Trash2,
  CheckCircle,
  Flame,
  Trophy,
  Plus,
  RotateCcw,
  AlertTriangle,
  MapPin,
  Calendar,
  Compass,
  ArrowRight,
  Info,
  Users,
  Image as ImageIcon,
  Menu,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const theme = {
  modal: {
    inputs:
      "w-full p-3 border border-gray-400 outline-none transition-all " +
      "focus:border-orange-500 focus:ring-1 focus:ring-orange-500 rounded-xl",
  },
};

export default function Goals() {
  const [activeEditingTask, setActiveEditingTask] = useState(null);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [taskPendingDeletion, setTaskPendingDeletion] = useState(null);
  const [editTaskModalOpen, setEditTaskModalOpen] = useState(false);

  const [goals, setGoals] = useState([]);
  const [goalFilter, setGoalFilter] = useState("*");

  const [newGoal, setNewGoal] = useState({
    goal_title: "",
    description: "",
    period: "day",
    reason: "",
  });
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // === LOCALSTORAGE OPS ==========================================
  const loadGoals = () => {
    try {
      const saved = localStorage.getItem("local_goals");
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Failed to load goals from localStorage", e);
    }
    return [];
  };

  const saveGoalsToStorage = (updatedGoals) => {
    setGoals(updatedGoals);
    localStorage.setItem("local_goals", JSON.stringify(updatedGoals));
  };

  const fetchGoals = () => {
    const allGoals = loadGoals();

    if (goalFilter === "achieved") {
      setGoals(allGoals.filter((g) => g.is_completed));
    } else if (goalFilter !== "*") {
      setGoals(
        allGoals.filter((g) => g.period === goalFilter && !g.is_completed),
      );
    } else {
      setGoals(allGoals.filter((g) => !g.is_completed));
    }
  };

  useEffect(() => {
    document.title = "Goals";
    fetchGoals();
  }, [goalFilter]);

  function handleAddGoal() {
    if (!newGoal.goal_title.trim()) {
      setErrorMessage("Goal title is required!");
      return;
    }

    const allGoals = loadGoals();
    const createdGoal = {
      id: Date.now().toString(),
      goal_title: newGoal.goal_title.trim(),
      description: newGoal.description.trim(),
      period: newGoal.period,
      reason: newGoal.reason.trim(),
      is_completed: false,
      created_at: new Date().toISOString(),
    };

    saveGoalsToStorage([createdGoal, ...allGoals]);
    setIsAddModalOpen(false);
    setNewGoal({
      goal_title: "",
      description: "",
      period: "day",
      reason: "",
    });
    fetchGoals();
  }

  function handleUpdateGoal(id, updatedData) {
    setLoading(true);
    const allGoals = loadGoals();
    const updatedGoals = allGoals.map((g) =>
      g.id === id ? { ...g, ...updatedData } : g,
    );
    saveGoalsToStorage(updatedGoals);
    fetchGoals();
    setLoading(false);
  }

  function handleDelete(id) {
    setLoading(true);
    const allGoals = loadGoals();
    const updatedGoals = allGoals.filter((g) => g.id !== id);
    saveGoalsToStorage(updatedGoals);
    fetchGoals();
    setLoading(false);
  }

  function toggleCompletion(goal) {
    setLoading(true);
    const allGoals = loadGoals();
    const updatedGoals = allGoals.map((g) =>
      g.id === goal.id ? { ...g, is_completed: !g.is_completed } : g,
    );
    saveGoalsToStorage(updatedGoals);
    fetchGoals();
    setLoading(false);
  }
  // ===================================================

  const formatPeriodLabel = (p) => {
    if (p === "achieved") return "Achieved";
    if (p === "*") return "All";
    return p
      .replace("months", " Months")
      .replace("month", "Month")
      .replace("year", "Year")
      .replace("day", "Day")
      .replace("week", "Week")
      .replace("2months", "2 Months")
      .replace("3months", "3 Months")
      .replace("6months", "6 Months");
  };

  const periodOptions = [
    "day",
    "week",
    "month",
    "2months",
    "3months",
    "6months",
    "year",
  ];

  return (
    <div className="min-h-screen bg-orange-200 pt-6 pb-12 relative font-montserrat">
    
      {loading && (
        <div className="fixed inset-0 bg-white/50 z-[100] flex items-center justify-center backdrop-blur-sm">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-orange-600"></div>
        </div>
      )}

      {/* === Modals ========================================= */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl">
            <h3 className="text-xl text-white bg-orange-500 text-center py-4 font-bold">
              Add a Goal
            </h3>
            <div className="p-6 space-y-4">
              {errorMessage && (
                <p className="text-red-500 text-xs font-bold mb-4 bg-red-50 p-2 rounded-lg">
                  {errorMessage}
                </p>
              )}

              <input
                placeholder="Goal Title"
                className={theme.modal.inputs}
                value={newGoal.goal_title}
                onChange={(e) => {
                  setNewGoal({ ...newGoal, goal_title: e.target.value });
                  if (e.target.value.trim()) setErrorMessage("");
                }}
              />

              <input
                placeholder="Description (Optional)"
                className={theme.modal.inputs}
                value={newGoal.description}
                onChange={(e) =>
                  setNewGoal({ ...newGoal, description: e.target.value })
                }
              />

              <select
                className={theme.modal.inputs}
                value={newGoal.period}
                onChange={(e) =>
                  setNewGoal({ ...newGoal, period: e.target.value })
                }
              >
                {periodOptions.map((p) => (
                  <option key={p} value={p}>
                    {formatPeriodLabel(p)}
                  </option>
                ))}
              </select>

              <textarea
                placeholder="Reason/Motivation (Optional)"
                className={`${theme.modal.inputs} min-h-[80px] max-h-[200px]`}
                value={newGoal.reason}
                onChange={(e) =>
                  setNewGoal({ ...newGoal, reason: e.target.value })
                }
              />

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="py-2 bg-gray-100 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddGoal}
                  className="py-2 bg-orange-500 text-white rounded-xl cursor-pointer"
                >
                  Add Goal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {editTaskModalOpen && activeEditingTask && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-3xl w-full max-w-sm space-y-4 font-montserrat">
            <h3 className="font-bold text-xl">Modify Goal</h3>

            <label className="text-md text-gray-500 font-bold">Goal</label>
            <input
              className={theme.modal.inputs}
              value={activeEditingTask.goal_title}
              onChange={(e) =>
                setActiveEditingTask({
                  ...activeEditingTask,
                  goal_title: e.target.value,
                })
              }
            />

            <label className="text-md text-gray-500 font-bold">Period</label>
            <select
              className={theme.modal.inputs}
              value={activeEditingTask.period}
              onChange={(e) =>
                setActiveEditingTask({
                  ...activeEditingTask,
                  period: e.target.value,
                })
              }
            >
              {periodOptions.map((p) => (
                <option key={p} value={p}>
                  {formatPeriodLabel(p)}
                </option>
              ))}
            </select>

            <label className="text-md text-gray-500 font-bold">
              Description
            </label>
            <textarea
              value={activeEditingTask.description || ""}
              onChange={(e) =>
                setActiveEditingTask({
                  ...activeEditingTask,
                  description: e.target.value,
                })
              }
              className="w-full p-4 rounded-xl bg-orange-100/70 min-h-[80px] max-h-[180px]"
            />

            <label className="text-md text-gray-500 font-bold">Reason</label>
            <textarea
              value={activeEditingTask.reason || ""}
              onChange={(e) =>
                setActiveEditingTask({
                  ...activeEditingTask,
                  reason: e.target.value,
                })
              }
              className="w-full p-4 rounded-xl bg-orange-100/90 min-h-[80px] max-h-[150px]"
            />

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setEditTaskModalOpen(false)}
                className="py-2 bg-gray-100 rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  handleUpdateGoal(activeEditingTask.id, {
                    goal_title: activeEditingTask.goal_title,
                    description: activeEditingTask.description,
                    period: activeEditingTask.period,
                    reason: activeEditingTask.reason,
                  });
                  setEditTaskModalOpen(false);
                }}
                className="py-2 bg-orange-500 text-white rounded-xl cursor-pointer"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteModalOpen && taskPendingDeletion && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-3xl w-full max-w-sm text-center space-y-4">
            <AlertTriangle className="mx-auto text-red-500" size={40} />
            <h3 className="text-lg font-bold">
              Delete "{taskPendingDeletion.goal_title}"?
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setDeleteModalOpen(false)}
                className="py-3 bg-gray-100 rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  handleDelete(taskPendingDeletion.id);
                  setDeleteModalOpen(false);
                }}
                className="py-3 bg-red-700 text-white rounded-xl cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
      {/* ==================================================== */}

      <div className="max-w-5xl mx-auto px-3">
        {/* === Header === */}
        <div className="py-4 text-center font-black">
          <h2 className="text-7xl font-montserrat font-black py-4 pb-2">
            Goals
          </h2>

          <div className="flex justify-center mb-6">
            <div className="bg-orange-500 text-white px-4 py-1 rounded-full font-montserrat font-bold text-sm flex items-center gap-2">
              <span>
                {goals.length} {goals.length === 1 ? "Goal" : "Goals"}
              </span>
            </div>
          </div>
        </div>

        <div className="min-h-screen bg-orange-200 text-[#1a110e] rounded-3xl">
          <main className="max-w-5xl mx-auto p-6 pt-1">
            {/* === Add Goal === */}
            <form className="mb-10 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setIsAddModalOpen(true)}
                className="cursor-pointer font-bold font-montserrat text-md bg-white/90 hover:bg-orange-500 focus:bg-orange-600 text-orange-600 hover:text-white focus:text-white border border-orange-700 hover:border-orange-700 w-[200px] mx-auto py-3 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 outline-none"
              >
                Add Goal
              </button>
            </form>

            {/* === Filter === */}
            <div className="w-full overflow-x-auto pb-4 mb-4">
              <div className="flex gap-2 justify-start md:justify-center min-w-max p-1">
                {[
                  "*",
                  "day",
                  "week",
                  "month",
                  "2months",
                  "3months",
                  "6months",
                  "year",
                  "achieved",
                ].map((f) => {
                  const label = formatPeriodLabel(f);

                  return (
                    <button
                      key={f}
                      onClick={() => setGoalFilter(f)}
                      className={`px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer border ${
                        goalFilter === f
                          ? "bg-orange-600 text-white border-orange-600 shadow-md"
                          : "bg-white text-slate-600 border-orange-100 hover:bg-orange-50"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* === Cards === */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {goals && goals.length > 0 ? (
                goals.map((goal) => (
                  <div
                    key={goal.id}
                    className="p-6 bg-white/90 hover:bg-white hover:ring-2 hover:ring-orange-500 rounded-3xl shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-black text-slate-900 capitalize">
                          {goal.goal_title}
                        </h3>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-orange-100 text-orange-800 rounded-lg">
                          {formatPeriodLabel(goal.period)}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 mb-4">
                        {goal.description}
                      </p>
                      {goal.reason && (
                        <div className="text-xs bg-orange-50 text-orange-700 p-3 rounded-xl italic mb-4">
                          "{goal.reason}"
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between items-center mt-auto border-t border-slate-50 pt-4">
                      <span className="text-[12px] font-bold tracking-tight px-3 py-1 rounded-full font-montserrat bg-orange-500 text-orange-100 border border-orange-100 shadow-sm">
                        {new Date(goal.created_at).toLocaleDateString(
                          undefined,
                          {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          },
                        )}
                      </span>

                      <div className="flex gap-1">
                        <button
                          onClick={() => {
                            setActiveEditingTask(goal);
                            setEditTaskModalOpen(true);
                          }}
                          className="p-2 text-slate-400 hover:text-orange-600 cursor-pointer"
                        >
                          <Edit3 size={16} />
                        </button>

                        <button
                          onClick={() => {
                            setTaskPendingDeletion(goal);
                            setDeleteModalOpen(true);
                          }}
                          className="p-2 text-slate-400 hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 size={16} />
                        </button>
                        <button
                          onClick={() => toggleCompletion(goal)}
                          className={`p-2 rounded-full cursor-pointer transition-colors ${
                            goal.is_completed
                              ? "text-blue-600 bg-emerald-50"
                              : "text-slate-400 hover:text-emerald-600"
                          }`}
                        >
                          <CheckCircle size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full flex justify-center py-10">
                  <p className="text-slate-600 font-medium">
                    No goals found. Start by creating one!
                  </p>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
