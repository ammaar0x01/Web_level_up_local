// src/components/tasks/Tasks.jsx
// @ts-nocheck
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
// import { pageNames } from "../../pages";
import TasksTemplate from "./TasksTemplate";

function TabButton({ isActive, onClick, label }) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 py-3 rounded-xl font-bold text-sm tracking-wide 
        transition-all duration-300 cursor-pointer 
        ${
          isActive
            ? "bg-white text-[#2c1611] shadow-md"
            : "text-[#8a817c] hover:text-[#2c1611]"
        }`}
    >
      {label}
    </button>
  );
}

export default function Tasks() {
//   document.title = "Tasks";

  const [activeTab, setActiveTab] = useState("daily");
  const [tasks, setTasks] = useState([]);
  const [profile, setProfile] = useState({ xp: 0 });
  const [loading, setLoading] = useState(true);

  // === LOCALSTORAGE OPS ==========================================
  const loadLocalData = () => {
    try {
      const savedTasks = localStorage.getItem("local_tasks");
      const savedProfile = localStorage.getItem("local_profile");

      const parsedTasks = savedTasks ? JSON.parse(savedTasks) : [];
      const parsedProfile = savedProfile ? JSON.parse(savedProfile) : { xp: 0 };

      setTasks(parsedTasks);
      setProfile(parsedProfile);
    } catch (e) {
      console.error("Failed to load local data", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLocalData();
  }, []);

  // Sync state changes back to local storage automatically
  const handleUpdateTasksAndProfile = (updatedTasks, updatedProfile) => {
    if (updatedTasks) {
      setTasks(updatedTasks);
      localStorage.setItem("local_tasks", JSON.stringify(updatedTasks));
    }
    if (updatedProfile) {
      setProfile(updatedProfile);
      localStorage.setItem("local_profile", JSON.stringify(updatedProfile));
    }
  };

  function renderTabContent(tab) {
    const filtered = tasks.filter((t) => t.frequency === tab);

    let title = "Daily Tasks";
    let bgClass = "bg-orange-300";
    let showDailyChallenges = true;

    if (tab === "weekly") {
      title = "Weekly Tasks";
      bgClass = "bg-green-300";
      showDailyChallenges = false;
    } else if (tab === "monthly") {
      title = "Monthly Tasks";
      bgClass = "bg-blue-300";
      showDailyChallenges = false;
    }

    return (
      <TasksTemplate
        tasks={filtered}
        setTasks={(newTasksOrFn) => {
          const nextTasks = typeof newTasksOrFn === "function" ? newTasksOrFn(tasks) : newTasksOrFn;
          // Keep other tab tasks intact while updating the current tab's items
          const otherTabTasks = tasks.filter((t) => t.frequency !== tab);
          handleUpdateTasksAndProfile([...otherTabTasks, ...nextTasks], null);
        }}
        profile={profile}
        setProfile={(newProfileOrFn) => {
          const nextProfile = typeof newProfileOrFn === "function" ? newProfileOrFn(profile) : newProfileOrFn;
          handleUpdateTasksAndProfile(null, nextProfile);
        }}
        frequency={tab}
        title={title}
        bgClass={bgClass}
        showDailyChallenges={showDailyChallenges}
      />
    );
  }

  if (loading) return null;

  return (
    <div
      className="min-h-screen bg-[#fcfbfa] relative
      pt-6 sm:pb-12"
    >
      <div className="sm:max-w-2xl sm:mx-auto sm:px-6">
        <div className="py-4 pb-10 text-center font-black">
          <h2 className="text-7xl font-montserrat py-4 pb-2">Tasks</h2>

          {/* --- XP Display Section */}
          {/* <div className="flex justify-center items-center gap-3">
            <div className="flex items-center gap-2 bg-white px-4 py-1.5 rounded-full shadow-sm border border-orange-100">
              <span className="text-orange-500 font-bold text-sm">XP</span>
              <span className="text-slate-800 font-black">
                {profile.xp || 0}
              </span>
            </div>

            <div className="flex items-center gap-2 bg-orange-500 text-white px-4 py-1.5 rounded-full shadow-sm">
              <span className="text-white/80 font-bold text-sm">Level</span>
              <span className="font-black">
                {Math.floor((profile.xp || 0) / 1000)}
              </span>
            </div>
          </div> */}

        </div>

        {/* --- Tab Switcher */}
        <div className="flex bg-[#f4f1ea] p-1.5 rounded-2xl mb-8 shadow-inner mx-3">
          <TabButton
            isActive={activeTab === "daily"}
            onClick={() => setActiveTab("daily")}
            label="Daily"
          />
          <TabButton
            isActive={activeTab === "weekly"}
            onClick={() => setActiveTab("weekly")}
            label="Weekly"
          />
          <TabButton
            isActive={activeTab === "monthly"}
            onClick={() => setActiveTab("monthly")}
            label="Monthly"
          />
        </div>

        {/* --- Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderTabContent(activeTab)}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
