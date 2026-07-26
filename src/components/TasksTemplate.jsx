// src/components/tasks/TasksTemplate.jsx
// @ts-nocheck
import React, { useState } from "react";
import {
  Edit3,
  Trash2,
  CheckCircle,
  Plus,
  AlertTriangle,
} from "lucide-react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
// import { playCheck, playSound, playUncheck } from "../../../hooks/playSound";

const theme = {
  h3: "text-xl font-montserrat font-semibold text-white tracking-[-1px] whitespace-nowrap",
  input_field:
    "flex-1 p-4 rounded-xl border border-gray-200 bg-white outline-none focus:ring-2 focus:ring-orange-500",
};

export default function TasksTemplate({
  tasks,
  setTasks,
  profile,
  setProfile,
  frequency,
  title,
  bgClass,
  showDailyChallenges = false,
}) {
  document.title = title;

  const [newTask, setNewTask] = useState("");
  const [activeEditingTask, setActiveEditingTask] = useState(null);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [taskPendingDeletion, setTaskPendingDeletion] = useState(null);
  const [editTaskModalOpen, setEditTaskModalOpen] = useState(false);
  const [errorModalOpen, setErrorModalOpen] = useState(false);
  const [isRepetitive, setIsRepetitive] = useState(false);

  const [filter, setFilter] = useState("all");
  const [isDailyChallenge, setIsDailyChallenge] = useState(false);

  const [isObjectivesOpen, setIsObjectivesOpen] = useState(false);
  const [isCompletedObjectivesOpen, setIsCompletedObjectivesOpen] = useState(false);
  const [isDailyObjectivesOpen, setIsDailyObjectivesOpen] = useState(true);

  // === LOCALSTORAGE MUTATIONS ==============================

  function addTask(e) {
    e.preventDefault();

    if (!newTask.trim()) {
      setErrorModalOpen(true);
      return;
    }

    const createdTask = {
      id: Date.now().toString(),
      title: newTask.trim(),
      status: "pending",
      xp: 100,
      frequency: frequency,
      is_repetitive: isRepetitive,
      is_daily_challenge: isDailyChallenge,
    };

    setTasks((prev) => [createdTask, ...prev]);
    setNewTask("");
    setIsRepetitive(false);
    setIsDailyChallenge(false);
  }

  function handleUpdateTask(e) {
    e.preventDefault();

    setTasks((prev) =>
      prev.map((t) => (t.id === activeEditingTask.id ? activeEditingTask : t))
    );

    setEditTaskModalOpen(false);
  }

  function handleDeleteTask() {
    setTasks((prev) => prev.filter((t) => t.id !== taskPendingDeletion.id));
    setDeleteModalOpen(false);
    setTaskPendingDeletion(null);
  }

  function toggleTaskStatus(task) {
    const newStatus = task.status === "completed" ? "pending" : "completed";

    // if (newStatus === "completed") {
    //   playCheck();
    // } else {
    //   playUncheck();
    // }

    const xpChange = newStatus === "completed" ? 50 : -50;
    const newXp = Math.max(0, (profile.xp || 0) + xpChange);

    setProfile((prev) => ({ ...prev, xp: newXp }));

    setTasks((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, status: newStatus } : t))
    );
  }

  const filteredTasks = tasks.filter((t) => {
    if (filter === "one-time") return !t.is_repetitive;
    if (filter === "repetitive") return t.is_repetitive;
    return true;
  });

  const objectiveCount = filteredTasks.filter(
    (t) => !t.is_daily_challenge && t.status !== "completed",
  ).length;

  const completedCount = filteredTasks.filter(
    (t) => t.status === "completed",
  ).length;

  const dailyObjectiveCount = filteredTasks.filter(
    (t) => t.is_daily_challenge && t.status !== "completed",
  ).length;

  return (
    <div
      className={`min-h-screen 
      ${bgClass} sm:${bgClass}/80 
      sm:border sm:border-black sm:border-[2px]
      text-[#1a110e] 
      rounded-tr-4xl rounded-tl-4xl rounded-br-none rounded-bl-none sm:rounded-3xl `}
    >
      {/* === Modals === */}
      {editTaskModalOpen && activeEditingTask && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white font-montserrat p-6 rounded-3xl w-full max-w-sm space-y-4">
            <h3 className="text-xl font-bold">Modify Task</h3>

            <textarea
              ref={(el) => {
                if (el) {
                  el.style.height = "auto";
                  el.style.height = `${el.scrollHeight}px`;
                }
              }}
              value={activeEditingTask.title}
              onInput={(e) => {
                e.target.style.height = "auto";
                e.target.style.height = `${e.target.scrollHeight}px`;
              }}
              onChange={(e) =>
                setActiveEditingTask({
                  ...activeEditingTask,
                  title: e.target.value,
                })
              }
              rows={1}
              className="w-full min-h-[80px] max-h-[200px] resize-none p-4 
                rounded-xl 
                bg-orange-100/70 
                outline-none focus:ring-2 focus:ring-emerald-500 transition-all 
                font-montserrat font-normal text-sm overflow-hidden"
            ></textarea>

            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="edit-repetitive"
                checked={activeEditingTask.is_repetitive || false}
                onChange={(e) =>
                  setActiveEditingTask({
                    ...activeEditingTask,
                    is_repetitive: e.target.checked,
                  })
                }
                className="w-4 h-4 accent-orange-600 cursor-pointer"
              />
              <label htmlFor="edit-repetitive" className="text-sm font-semibold text-slate-700 cursor-pointer">
                Repetitive Task
              </label>
            </div>

            <div className="space-y-2 pt-1 pb-5 border-t border-gray-100">
              <p className="text-xs font-bold uppercase text-slate-500 pb-1">Frequency</p>
              <div className="grid grid-cols-3 gap-2">
                {["daily", "weekly", "monthly"].map((freqOption) => (
                  <label
                    key={freqOption}
                    className={`flex items-center justify-center gap-1.5 p-2 rounded-xl border text-xs font-bold capitalize cursor-pointer transition-all ${
                      activeEditingTask.frequency === freqOption
                        ? "bg-orange-500 text-white border-orange-500"
                        : "bg-white text-slate-700 border-gray-200 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="edit-frequency"
                      value={freqOption}
                      checked={activeEditingTask.frequency === freqOption}
                      onChange={() =>
                        setActiveEditingTask({
                          ...activeEditingTask,
                          frequency: freqOption,
                        })
                      }
                      className="hidden"
                    />
                    {freqOption}
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => setEditTaskModalOpen(false)}
                className="cursor-pointer py-2 bg-gray-200 rounded-xl font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateTask}
                className="cursor-pointer py-2 bg-orange-500 text-white rounded-xl font-semibold"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-3xl w-full max-w-sm text-center space-y-4">
            <AlertTriangle className="mx-auto text-red-500" size={40} />
            <h3 className="text-lg font-black">Delete this task?</h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setDeleteModalOpen(false)}
                className="cursor-pointer py-3 bg-gray-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteTask}
                className="cursor-pointer py-3 bg-red-700 text-white rounded-xl"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {errorModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-3xl w-full max-w-sm text-center space-y-4">
            <h3 className="font-montserrat text-xl font-bold text-red-600">
              Oops!
            </h3>
            <p className="text-slate-600">
              Please enter a task name before trying to add it to your quest
              log.
            </p>
            <button
              onClick={() => setErrorModalOpen(false)}
              className="w-full py-3 bg-slate-900 text-white rounded-xl cursor-pointer"
            >
              Understood
            </button>
          </div>
        </div>
      )}

      <main className="max-w-2xl mx-auto p-6 pt-6">
        <h2 className="text-4xl font-black font-montserrat tracking-tight py-4 pb-8 text-center">
          {title}
        </h2>

        {/* === Add a task */}
        <form
          onSubmit={(e) => addTask(e)}
          className="mb-8 p-4 bg-white rounded-2xl shadow-xl border-black"
        >
          <div className="flex flex-nowrap gap-2 mb-3 w-full">
            <input
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Add a new task..."
              className={`${theme.input_field} flex-1 min-w-0 bg-white`}
            />
            <button
              type="submit"
              className="bg-slate-900 hover:bg-orange-600 focus:bg-orange-600 
                outline-none cursor-pointer text-white 
                px-4 md:px-6 py-3 rounded-xl 
                flex items-center justify-center 
                gap-2 transition-all shrink-0"
            //   onFocus={() => playSound?.('hover')}
            //   onMouseEnter={() => playSound?.('hover')}
            //   onClick={() => {
            //     playSound?.('click');
            //   }}
            >
              <Plus size={18} />
              <span className="hidden md:inline">Add</span>
            </button>
          </div>

          <div className="flex items-center gap-6 text-sm font-bold text-slate-600">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isRepetitive}
                onChange={(e) => setIsRepetitive(e.target.checked)}
                className="accent-orange-600"
              />
              Repetitive
            </label>

            {showDailyChallenges && (
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isDailyChallenge}
                  onChange={(e) => setIsDailyChallenge(e.target.checked)}
                  className="accent-orange-600"
                />
                Daily Challenge
              </label>
            )}
          </div>
        </form>

        {/* === Filter Bar */}
        <div className="flex flex-col md:flex-row justify-center justify-between items-center gap-4">
          <div
            className="flex flex-row md:flex-row justify-center items-center mb-6 gap-2 p-1 bg-white 
            rounded-xl shadow-sm border border-slate-100 w-full overflow-x-auto"
          >
            {["all", "one-time", "repetitive"].map((f) => {
              const count = tasks.filter((t) => {
                if (f === "all") return true;
                if (f === "one-time") return !t.is_repetitive;
                if (f === "repetitive") return t.is_repetitive;
                return false;
              }).length;

              return (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-2 rounded-lg text-xs md:text-sm font-bold capitalize transition-all 
                    flex flex-col md:flex-row 
                    justify-center items-center 
                    md:gap-2 flex-1
                    ${filter === f ? "bg-orange-400 text-white" : "hover:bg-slate-50"}
                    outline-none cursor-pointer
                  `}
                >
                  <span className="mb-1 sm:mb-0">{f}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full 
                      ${filter === f ? "bg-orange-600" : "bg-slate-100"}`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* === Tasks */}
        <div>
            {/* --- Daily Challenges */}
          {showDailyChallenges && (
            <section className="bg-black mb-10 p-3 rounded-xl">
              <div
                className="flex items-center gap-4 cursor-pointer bg-black p-3 rounded-xl"
                onClick={() => setIsDailyObjectivesOpen(!isDailyObjectivesOpen)}
              >
                <h3 className="text-2xl sm:text-3xl text-orange-300 font-yesteryear">
                  Daily Challenges
                </h3>
                <hr className="flex-grow border-t-3 border-slate-900/0" />
                <span className="px-3 py-1 font-yesteryear text-orange-300 
                  text-xl sm:text-2xl font-light rounded-lg">
                  {dailyObjectiveCount}
                </span>
              </div>

              <AnimatePresence initial={false}>
                {isDailyObjectivesOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-2 mb-4">
                      {filteredTasks
                        .filter(
                          (t) => t.is_daily_challenge && t.status !== "completed"
                        )
                        .map((task) => (
                          <TaskItem
                            key={task.id}
                            task={task}
                            onToggle={() => toggleTaskStatus(task)}
                            onDelete={() => {
                              setTaskPendingDeletion(task);
                              setDeleteModalOpen(true);
                            }}
                            onEdit={() => {
                              setActiveEditingTask({ ...task });
                              setEditTaskModalOpen(true);
                            }}
                            theme={`bg-black text-white`}
                          />
                        ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>
          )}

          {/* --- Incomplete */}
          <section className="bg-white/0 mb-5 rounded-xl">
            <div
              className="flex items-center gap-4 mb-4 cursor-pointer bg-orange-500 p-3 rounded-tr-xl rounded-tl-xl"
              onClick={() => setIsObjectivesOpen(!isObjectivesOpen)}
            >
              <h3 className={theme.h3}>Objectives</h3>
              <hr className="flex-grow border-t-3 border-slate-900/0" />
              <span className="px-3 py-1 bg-slate-900 text-white text-xs font-bold rounded-xl">
                {objectiveCount}
              </span>
              
              <motion.span
                animate={{ rotate: isObjectivesOpen ? 180 : 0 }}
                className="text-black"
              >
                ▼
              </motion.span>
            </div>

            <AnimatePresence initial={false}>
              {isObjectivesOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="space-y-2">
                    {filteredTasks
                      .filter(
                        (t) =>
                          !t.is_daily_challenge && t.status !== "completed",
                      )
                      .map((task) => (
                        <TaskItem
                          key={task.id}
                          task={task}
                          onToggle={() => toggleTaskStatus(task)}
                          onDelete={() => {
                            setTaskPendingDeletion(task);
                            setDeleteModalOpen(true);
                          }}
                          onEdit={() => {
                            setActiveEditingTask({ ...task });
                            setEditTaskModalOpen(true);
                          }}
                          theme=""
                        />
                      ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* --- Complete */}
          <section className="bg-white/0 mb-5 rounded-xl">
          {/* <section className="bg-white mb-5 rounded-tr-xl rounded-tl-xl"> */}

            <div
              className="flex items-center gap-4 mb-4 cursor-pointer bg-orange-500 p-3 rounded-tr-xl rounded-tl-xl"
              onClick={() =>
                setIsCompletedObjectivesOpen(!isCompletedObjectivesOpen)
              }
            >
              <h3 className={theme.h3}>Completed</h3>
              <hr className="flex-grow border-t-3 border-slate-900/0" />
              <span className="px-3 py-1 bg-slate-900 text-white text-xs font-bold rounded-xl">
                {completedCount}
              </span>
              <motion.span
                animate={{ rotate: isCompletedObjectivesOpen ? 180 : 0 }}
                className="text-black"
              >
                ▼
              </motion.span>
            </div>

            <AnimatePresence initial={false}>
              {isCompletedObjectivesOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="space-y-2">
                    {filteredTasks
                      .filter((t) => t.status === "completed")
                      .map((task) => (
                        <TaskItem
                          key={task.id}
                          task={task}
                          onToggle={() => toggleTaskStatus(task)}
                          onDelete={() => {
                            setTaskPendingDeletion(task);
                            setDeleteModalOpen(true);
                          }}
                          onEdit={() => {
                            setActiveEditingTask({ ...task });
                            setEditTaskModalOpen(true);
                          }}
                          theme=""
                        />
                      ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </div>
      </main>
    </div>
  );
}

function TaskItem({ task, onToggle, onDelete, onEdit, theme }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const x = useMotionValue(0); 
  
  const actionLabel = task.status === "completed" ? "Uncheck" : "Complete";
  const checkOpacity = useTransform(x, [0, 80], [0, 1]);
  const deleteOpacity = useTransform(x, [-80, 0], [1, 0]);

  const handleDragEnd = (event, info) => {
    if (info.offset.x > 100 && task.status !== "completed") {
      onToggle(); 
    } else if (info.offset.x < -100) {
      onDelete(); 
    }
  };

  return (
    <div className="relative overflow-hidden rounded-xl mb-2">
      <div className="absolute inset-0 flex items-center justify-between px-6 bg-slate-100 rounded-xl">
        <motion.div 
          style={{ opacity: checkOpacity }} 
          className="flex items-center gap-2 text-blue-600 font-bold font-montserrat text-sm"
        >
          <CheckCircle size={22} />
          <span>{actionLabel}</span>
        </motion.div>

        <motion.div 
          style={{ opacity: deleteOpacity }} 
          className="flex items-center gap-2 text-red-600 font-bold font-montserrat text-sm ml-auto"
        >
          <span>Delete</span>
          <Trash2 size={22} />
        </motion.div>
      </div>

        {/* --- Content --- */}
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }} 
        style={{ x }}
        onDragEnd={handleDragEnd}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={() => {
          setIsExpanded(!isExpanded);
        }}
        className={`
          relative z-10 
          p-4 m-0 
          flex items-center justify-between group
          cursor-pointer shadow-sm
          ${theme}`}
      >
        <div className="flex items-center gap-3 flex-1 overflow-hidden">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            className={`cursor-pointer p-2 rounded-full transition-colors ${
              task.status === "completed"
                ? "text-emerald-500 bg-emerald-50"
                : "text-slate-300 hover:text-emerald-500"
            }`}
          >
            <CheckCircle size={20} />
          </button>
          
          <span className={`text-sm font-semibold font-montserrat truncate 
          ${theme}
            ${task.status === "completed" ? "line-through text-slate-400" : "text-slate-700"}`}
            >
            {task.title}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit();
            }}
            className="p-2 text-slate-400 hover:text-orange-600 cursor-pointer"
          >
            <Edit3 size={16} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="p-2 text-slate-400 hover:text-red-600 cursor-pointer"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </motion.div>
    </div>
  );
}


// function Item({ task, onToggle, onDelete, onEdit, theme }) {
//   const [isExpanded, setIsExpanded] = useState(false);

//   const x = useMotionValue(0); 
  
//   const checkOpacity = useTransform(x, [0, 80], [0, 1]);
//   const deleteOpacity = useTransform(x, [-80, 0], [1, 0]);

//   const handleDragEnd = (event, info) => {
//     if (info.offset.x > 100 && task.status !== "completed") {
//       onToggle(); 
//     } else if (info.offset.x < -100) {
//       onDelete(); 
//     }
//   };

//   return (
//     <div className="relative overflow-hidden rounded-xl mb-2">
//       <div className="absolute inset-0 flex items-center justify-between px-6 bg-zinc-900 rounded-xl">
//         <motion.div 
//           style={{ opacity: checkOpacity }} 
//           className="flex items-center gap-2 text-emerald-400 font-bold font-montserrat text-sm"
//         >
//           <CheckCircle size={22} />
//           <span>Complete</span>
//         </motion.div>

//         <motion.div 
//           style={{ opacity: deleteOpacity }} 
//           className="flex items-center gap-2 text-red-500 font-bold font-montserrat text-sm ml-auto"
//         >
//           <span>Delete</span>
//           <Trash2 size={22} />
//         </motion.div>
//       </div>

//       <motion.div
//         drag="x"
//         dragConstraints={{ left: 0, right: 0 }} 
//         style={{ x }}
//         onDragEnd={handleDragEnd}
//         initial={{ opacity: 0, y: 10 }}
//         animate={{ opacity: 1, y: 0 }}
//         onClick={() => setIsExpanded(!isExpanded)}
//         className={`
//           relative z-10 bg-black
//           p-4 m-0 
//           flex items-start justify-between group items-center
//           cursor-pointer 
//           ${theme}`}
//       >
//         <div className="flex items-center gap-3 flex-1 overflow-hidden">
//           <button
//             onClick={(e) => {
//               e.stopPropagation();
//               onToggle();
//             }}
//             className={`cursor-pointer p-2 rounded-full transition-colors mt-0.5 ${
//               task.status === "completed"
//                 ? "text-emerald-500"
//                 : "text-slate-300 hover:text-emerald-600"
//             }`}
//           >
//             <CheckCircle size={22} />
//           </button>

//           <div className="flex-1 min-w-0">
//             <h3
//               className={`font-montserrat font-medium break-words leading-tight 
//                 ${
//                   task.status === "completed"
//                     ? "line-through opacity-50"
//                     : "text-slate-100"
//                 }`}
//             >
//               {task.title}
//             </h3>

//             {/* <div
//               className={`${isExpanded ? "opacity-100" : "opacity-0"} 
//               group-hover:opacity-100 transition-opacity 
//               font-montserrat font-medium text-orange-600    
//               tracking-[0px] mt-1`}
//             > */}
//               {/* <p className="text-[10px] sm:text-[14px] text-slate-500">
//                 {formatJoinDate(task.created_at)}
//               </p>  */}
//             {/* </div> */}
//           </div>
//         </div>

//         <div
//           className={`${isExpanded ? "opacity-100" : "opacity-0"} group-hover:opacity-100 transition-opacity flex items-center gap-1 ml-4 shrink-0`}
//           onClick={(e) => e.stopPropagation()}
//         >
//           <button
//             onClick={() => {
//               playSound('click');
//               onEdit();
//             }}
//             className="cursor-pointer p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all"
//           >
//             <Edit3 size={18} />
//           </button>
//           <button
//           onClick={() => {
//               playAlert();
//               onDelete();
//             }}
//             className="cursor-pointer p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
//           >
//             <Trash2 size={18} />
//           </button>
//         </div>
//       </motion.div>
//     </div>
//   );
// }

