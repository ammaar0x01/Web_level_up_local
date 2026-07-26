// // src/components/Home.jsx
// // @ts-nocheck
// import React, { useState, useEffect } from "react";
// import { 
//   FileText, 
//   CheckSquare, 
//   Target, 
//   Info, 
//   ArrowRight, 
//   Sparkles, 
//   Trophy,
//   Compass
// } from "lucide-react";
// import { motion } from "framer-motion";

// export default function Home() {
//   const [profile, setProfile] = useState({ xp: 0 });
//   const [tasks, setTasks] = useState([]);

//   useEffect(() => {
//     try {
//       const savedProfile = localStorage.getItem("local_profile");
//       const savedTasks = localStorage.getItem("local_tasks");
//       if (savedProfile) setProfile(JSON.parse(savedProfile));
//       if (savedTasks) setTasks(JSON.parse(savedTasks));
//     } catch (e) {
//       console.error("Failed to load user state", e);
//     }
//   }, []);

//   const completedTasksCount = tasks.filter((t) => t.status === "completed").length;
//   const totalTasksCount = tasks.length;
//   const userLevel = Math.floor((profile.xp || 0) / 1000);

//   const quickNav = [
//     { name: "Notes", href: "/notes", icon: FileText, desc: "Capture your thoughts & documentation", color: "bg-white text-black hover:border-orange-500" },
//     { name: "Tasks", href: "/tasks", icon: CheckSquare, desc: "Manage your daily objectives & XP", color: "bg-white text-black hover:border-orange-500" },
//     { name: "Goals", href: "/goals", icon: Target, desc: "Track long-term milestones & quests", color: "bg-white text-black hover:border-orange-500" },
//     { name: "Help", href: "/help", icon: Info, desc: "Learn more about this workspace", color: "bg-white text-black hover:border-orange-500" },
//   ];

//   return (
//     <div className="min-h-screen bg-orange-200 text-black font-montserrat relative pt-6 pb-24 px-4 sm:px-6">
//       <div className="max-w-2xl mx-auto space-y-6">
        
//         {/* === Header Hero Card === */}
//         <motion.div 
//           initial={{ opacity: 0, y: 15 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="bg-black text-white p-6 sm:p-8 rounded-3xl shadow-xl border-2 border-black relative overflow-hidden"
//         >
//           <div className="absolute -right-6 -bottom-6 opacity-10 pointer-events-none">
//             <Compass size={180} />
//           </div>

//           <div className="flex items-center gap-2 text-orange-400 text-xs font-bold uppercase tracking-wider mb-2">
//             <Sparkles size={16} />
//             <span>Welcome Back</span>
//           </div>

//           <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">
//             Level Up Your <span className="text-orange-500">Day.</span>
//           </h1>

//           <p className="text-slate-300 text-sm sm:text-base max-w-md mb-6 leading-relaxed">
//             Your personal command center for tracking tasks, organizing notes, and achieving goals.
//           </p>

//           {/* Quick Stats Pill */}
//           {/* <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-800">
//             <div className="flex items-center gap-2 bg-orange-500 text-white px-3.5 py-1.5 rounded-full text-xs font-black shadow-sm">
//               <Trophy size={14} />
//               <span>Level {userLevel}</span>
//             </div>

//             <div className="flex items-center gap-2 bg-white text-slate-900 px-3.5 py-1.5 rounded-full text-xs font-black shadow-sm">
//               <span className="text-orange-600">XP</span>
//               <span>{profile.xp || 0}</span>
//             </div>

//             <div className="flex items-center gap-2 bg-slate-900 text-slate-300 px-3.5 py-1.5 rounded-full text-xs font-bold border border-slate-800">
//               <CheckSquare size={14} className="text-orange-400" />
//               <span>{completedTasksCount} / {totalTasksCount} Tasks Completed</span>
//             </div>
//           </div>
//            */}
//         </motion.div>

//         {/* === Quick Navigation Grid === */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//           {quickNav.map((item, index) => {
//             const Icon = item.icon;
//             return (
//               <motion.div
//                 key={item.name}
//                 initial={{ opacity: 0, y: 15 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: index * 0.05 }}
//               >
//                 <a
//                   href={item.href}
//                   className={`block p-5 rounded-2xl border-2 border-black shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${item.color} group`}
//                 >
//                   <div className="flex items-center justify-between mb-3">
//                     <div className="p-3 bg-orange-100 text-orange-600 rounded-xl group-hover:bg-orange-500 group-hover:text-white transition-colors">
//                       <Icon size={22} />
//                     </div>
//                     <ArrowRight size={18} className="text-slate-400 group-hover:translate-x-1 group-hover:text-orange-500 transition-all" />
//                   </div>

//                   <h3 className="text-lg font-black tracking-tight mb-1">
//                     {item.name}
//                   </h3>
//                   <p className="text-xs text-slate-600 font-medium">
//                     {item.desc}
//                   </p>
//                 </a>
//               </motion.div>
//             );
//           })}
//         </div>

//         {/* === Daily Motivation Footer Card === */}
//         <motion.div 
//           initial={{ opacity: 0, y: 15 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2 }}
//           className="bg-white p-6 rounded-3xl border-2 border-black shadow-md flex items-center justify-between gap-4"
//         >
//           <div className="space-y-1">
//             <span className="text-[10px] font-extrabold uppercase tracking-widest text-orange-600 bg-orange-100 px-2 py-0.5 rounded-md">
//               Focus
//             </span>
//             <h4 className="text-base font-black text-slate-900 pt-1">
//               "Consistency is the key to mastery."
//             </h4>
//             <p className="text-xs text-slate-500">
//               Check off your daily objectives to maintain your streak and earn experience points.
//             </p>
//           </div>

//           <a
//             href="/tasks"
//             className="shrink-0 bg-black text-white hover:bg-orange-600 transition-colors px-4 py-3 rounded-2xl text-xs font-black flex items-center gap-1.5 shadow-sm"
//           >
//             <span>Open Tasks</span>
//             <ArrowRight size={14} />
//           </a>
//         </motion.div>

//       </div>
//     </div>
//   );
// }


// src/components/Home.jsx
// @ts-nocheck
import React, { useState, useEffect } from "react";
import { 
  FileText, 
  CheckSquare, 
  Target, 
  Info, 
  ArrowRight, 
  Sparkles, 
  Trophy,
  Compass,
  Download,
  Upload,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";
import { motion } from "framer-motion";


export default function Home() {
  const [profile, setProfile] = useState({ xp: 0 });
  const [tasks, setTasks] = useState([]);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [importDataText, setImportDataText] = useState("");
  const [importStatus, setImportStatus] = useState(null);

  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem("local_profile");
      const savedTasks = localStorage.getItem("local_tasks");
      if (savedProfile) setProfile(JSON.parse(savedProfile));
      if (savedTasks) setTasks(JSON.parse(savedTasks));
    } catch (e) {
      console.error("Failed to load user state", e);
    }
  }, []);

  const completedTasksCount = tasks.filter((t) => t.status === "completed").length;
  const totalTasksCount = tasks.length;
  const userLevel = Math.floor((profile.xp || 0) / 1000);

  // === Export LocalStorage Data ===
  const handleExport = () => {
    try {
      const backup = {
        tasks: localStorage.getItem("local_tasks"),
        profile: localStorage.getItem("local_profile"),
        notes: localStorage.getItem("local_notes"),
        goals: localStorage.getItem("local_goals"),
        exportDate: new Date().toISOString(),
      };

      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backup, null, 2));
      const downloadAnchor = document.createElement("a");
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `levelup_backup_${new Date().toISOString().slice(0, 10)}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();

      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 4000);
    } catch (e) {
      console.error("Export failed", e);
    }
  };

  // === Import LocalStorage Data ===
  const handleImport = (e) => {
    e.preventDefault();
    setImportStatus(null);

    try {
      const parsed = JSON.parse(importDataText);

      if (parsed.tasks) localStorage.setItem("local_tasks", parsed.tasks);
      if (parsed.profile) localStorage.setItem("local_profile", parsed.profile);
      if (parsed.notes) localStorage.setItem("local_notes", parsed.notes);
      if (parsed.goals) localStorage.setItem("local_goals", parsed.goals);

      setImportStatus({ success: true, message: "Data imported successfully! Reloading..." });
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    } catch (err) {
      console.error(err);
      setImportStatus({ success: false, message: "Invalid JSON format. Please verify your backup file contents." });
    }
  };

  // Read uploaded JSON file
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setImportDataText(event.target.result);
    };
    reader.readAsText(file);
  };

  const quickNav = [
    { name: "Notes", href: "/notes", icon: FileText, desc: "Capture your thoughts & documentation", color: "bg-white text-black hover:border-orange-500" },
    { name: "Tasks", href: "/tasks", icon: CheckSquare, desc: "Manage your daily objectives & XP", color: "bg-white text-black hover:border-orange-500" },
    { name: "Goals", href: "/goals", icon: Target, desc: "Track long-term milestones & quests", color: "bg-white text-black hover:border-orange-500" },
    { name: "Help", href: "/help", icon: Info, desc: "Learn more about this workspace", color: "bg-white text-black hover:border-orange-500" },
  ];

  return (
    <div className="min-h-screen bg-orange-200 text-black font-montserrat relative pt-6 pb-24 px-4 sm:px-6">
      
      {/* === Import Modal === */}
      {importModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-3xl w-full max-w-sm space-y-4">
            <h3 className="text-xl font-black text-slate-900">Import Data</h3>
            <p className="text-xs text-slate-500">
              Upload your saved JSON backup file or paste your backup configuration code below.
            </p>

            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                Upload Backup File (.json)
              </label>
              <input
                type="file"
                accept=".json"
                onChange={handleFileUpload}
                className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-orange-100 file:text-orange-700 hover:file:bg-orange-200 cursor-pointer"
              />
            </div>

            <form onSubmit={handleImport} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                  Or Paste JSON Code Here
                </label>
                <textarea
                  rows={4}
                  value={importDataText}
                  onChange={(e) => setImportDataText(e.target.value)}
                  placeholder='{"tasks": "...", "profile": "..."}'
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 font-mono text-xs outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                />
              </div>

              {importStatus && (
                <div className={`flex items-center gap-2 text-xs font-bold p-3 rounded-xl border ${importStatus.success ? "text-emerald-600 bg-emerald-50 border-emerald-200" : "text-red-600 bg-red-50 border-red-200"}`}>
                  {importStatus.success ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
                  <span>{importStatus.message}</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setImportModalOpen(false)}
                  className="cursor-pointer py-3 bg-gray-100 rounded-2xl font-semibold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="cursor-pointer py-3 bg-black text-white hover:bg-orange-600 rounded-2xl font-black text-xs shadow-sm transition-colors"
                >
                  Import Data
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="max-w-2xl mx-auto space-y-6">
        
        {/* === Header Hero Card === */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-black text-white p-6 sm:p-8 rounded-3xl shadow-xl border-2 border-black relative overflow-hidden"
        >
          <div className="absolute -right-6 -bottom-6 opacity-10 pointer-events-none">
            <Compass size={180} />
          </div>

          <div className="flex items-center gap-2 text-orange-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles size={16} />
            <span>Welcome Back</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">
            Level Up Your <span className="text-orange-500">Day.</span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base max-w-md mb-6 leading-relaxed">
            Your personal command center for tracking tasks, organizing notes, and achieving goals.
          </p>

          {/* Quick Stats Pill */}
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-800">
            <div className="flex items-center gap-2 bg-orange-500 text-white px-3.5 py-1.5 rounded-full text-xs font-black shadow-sm">
              <Trophy size={14} />
              <span>Level {userLevel}</span>
            </div>

            <div className="flex items-center gap-2 bg-white text-slate-900 px-3.5 py-1.5 rounded-full text-xs font-black shadow-sm">
              <span className="text-orange-600">XP</span>
              <span>{profile.xp || 0}</span>
            </div>

            <div className="flex items-center gap-2 bg-slate-900 text-slate-300 px-3.5 py-1.5 rounded-full text-xs font-bold border border-slate-800">
              <CheckSquare size={14} className="text-orange-400" />
              <span>{completedTasksCount} / {totalTasksCount} Tasks Completed</span>
            </div>
          </div>
        </motion.div>

        {/* === Quick Navigation Grid === */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {quickNav.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <a
                  href={item.href}
                  className={`block p-5 rounded-2xl border-2 border-black shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${item.color} group`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-3 bg-orange-100 text-orange-600 rounded-xl group-hover:bg-orange-500 group-hover:text-white transition-colors">
                      <Icon size={22} />
                    </div>
                    <ArrowRight size={18} className="text-slate-400 group-hover:translate-x-1 group-hover:text-orange-500 transition-all" />
                  </div>

                  <h3 className="text-lg font-black tracking-tight mb-1">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-600 font-medium">
                    {item.desc}
                  </p>
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* === Data Backup & Restore Hub Bar === */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white p-5 rounded-3xl border-2 border-black shadow-md space-y-3"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-black text-slate-900">Data & Storage Backups</h4>
              <p className="text-[11px] text-slate-500">Export or import your browser local configuration securely.</p>
            </div>
            {exportSuccess && (
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                Backup Downloaded!
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              onClick={handleExport}
              className="cursor-pointer bg-black text-white hover:bg-orange-600 transition-colors py-3 px-4 rounded-2xl text-xs font-black flex items-center justify-center gap-2 shadow-sm"
            >
              <Download size={15} />
              <span>Export Data</span>
            </button>

            <button
              onClick={() => setImportModalOpen(true)}
              className="cursor-pointer bg-orange-100 text-orange-900 hover:bg-orange-200 transition-colors py-3 px-4 rounded-2xl text-xs font-black flex items-center justify-center gap-2 border border-orange-300 shadow-sm"
            >
              <Upload size={15} />
              <span>Import Data</span>
            </button>
          </div>
        </motion.div>

        {/* === Daily Motivation Footer Card === */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-3xl border-2 border-black shadow-md flex items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-orange-600 bg-orange-100 px-2 py-0.5 rounded-md">
              Focus
            </span>
            <h4 className="text-base font-black text-slate-900 pt-1">
              "Consistency is the key to mastery."
            </h4>
            <p className="text-xs text-slate-500">
              Check off your daily objectives to maintain your streak and earn experience points.
            </p>
          </div>

          <a
            href="/tasks"
            className="shrink-0 bg-black text-white hover:bg-orange-600 transition-colors px-4 py-3 rounded-2xl text-xs font-black flex items-center gap-1.5 shadow-sm"
          >
            <span>Open Tasks</span>
            <ArrowRight size={14} />
          </a>
        </motion.div>

      </div>
    </div>
  );
}