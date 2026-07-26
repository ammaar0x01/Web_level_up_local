// // src/components/Help.jsx
// // @ts-nocheck
// import React, { useState } from "react";
// import { 
//   HelpCircle, 
//   Download, 
//   Upload, 
//   HardDrive, 
//   AlertTriangle, 
//   CheckCircle2, 
//   ChevronDown, 
//   Sparkles,
//   ArrowLeft
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";

// export default function Help() {
//   const [openSection, setOpenSection] = useState("backup");
//   const [exportSuccess, setExportSuccess] = useState(false);
//   const [importDataText, setImportDataText] = useState("");
//   const [importStatus, setImportStatus] = useState(null);

//   // === Export LocalStorage Data ===
//   const handleExport = () => {
//     try {
//       const backup = {
//         tasks: localStorage.getItem("local_tasks"),
//         profile: localStorage.getItem("local_profile"),
//         notes: localStorage.getItem("local_notes"),
//         goals: localStorage.getItem("local_goals"),
//         exportDate: new Date().toISOString(),
//       };

//       const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backup, null, 2));
//       const downloadAnchor = document.createElement("a");
//       downloadAnchor.setAttribute("href", dataStr);
//       downloadAnchor.setAttribute("download", `levelup_backup_${new Date().toISOString().slice(0, 10)}.json`);
//       document.body.appendChild(downloadAnchor);
//       downloadAnchor.click();
//       downloadAnchor.remove();

//       setExportSuccess(true);
//       setTimeout(() => setExportSuccess(false), 4000);
//     } catch (e) {
//       console.error("Export failed", e);
//     }
//   };

//   // === Import LocalStorage Data ===
//   const handleImport = (e) => {
//     e.preventDefault();
//     setImportStatus(null);

//     try {
//       const parsed = JSON.parse(importDataText);

//       if (parsed.tasks) localStorage.setItem("local_tasks", parsed.tasks);
//       if (parsed.profile) localStorage.setItem("local_profile", parsed.profile);
//       if (parsed.notes) localStorage.setItem("local_notes", parsed.notes);
//       if (parsed.goals) localStorage.setItem("local_goals", parsed.goals);

//       setImportStatus({ success: true, message: "Data imported successfully! Reloading..." });
//       setTimeout(() => {
//         window.location.reload();
//       }, 1500);
//     } catch (err) {
//       console.error(err);
//       setImportStatus({ success: false, message: "Invalid JSON format. Please verify your backup file contents." });
//     }
//   };

//   // Read uploaded JSON file
//   const handleFileUpload = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     const reader = new FileReader();
//     reader.onload = (event) => {
//       setImportDataText(event.target.result);
//     };
//     reader.readAsText(file);
//   };

//   return (
//     <div className="min-h-screen bg-orange-200 text-black font-montserrat relative pt-6 pb-24 px-4 sm:px-6">
//       <div className="max-w-2xl mx-auto space-y-6">

//         {/* === Header Card === */}
//         <motion.div 
//           initial={{ opacity: 0, y: 15 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="bg-black text-white p-6 sm:p-8 rounded-3xl shadow-xl border-2 border-black relative overflow-hidden"
//         >
//           <div className="flex items-center justify-between mb-2">
//             <a 
//               href="/"
//               className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-400 hover:text-white transition-colors"
//             >
//               <ArrowLeft size={14} />
//               <span>Back to Home</span>
//             </a>
//             <div className="flex items-center gap-1.5 bg-orange-500/20 text-orange-400 px-3 py-1 rounded-full text-xs font-bold border border-orange-500/30">
//               <Sparkles size={14} />
//               <span>Guide & FAQ</span>
//             </div>
//           </div>

//           <h1 className="text-3xl sm:text-4xl font-black tracking-tight mb-2">
//             Help & <span className="text-orange-500">Support.</span>
//           </h1>
//           <p className="text-slate-300 text-xs sm:text-sm">
//             Find instructions on how to manage your local data, backups, and workspace settings.
//           </p>
//         </motion.div>

//         {/* === Accordion Sections === */}
//         <div className="space-y-4">

//           {/* === Issue 1: Import / Export Data === */}
//           <motion.div 
//             initial={{ opacity: 0, y: 15 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="bg-white rounded-3xl border-2 border-black shadow-md overflow-hidden"
//           >
//             <button
//               onClick={() => setOpenSection(openSection === "backup" ? "" : "backup")}
//               className="w-full p-6 flex items-center justify-between text-left cursor-pointer bg-white hover:bg-orange-50/50 transition-colors"
//             >
//               <div className="flex items-center gap-3">
//                 <div className="p-3 bg-orange-100 text-orange-600 rounded-2xl">
//                   <HardDrive size={22} />
//                 </div>
//                 <div>
//                   <h3 className="text-base sm:text-lg font-black text-slate-900">
//                     How to Import & Export Your Browser Data
//                   </h3>
//                   <p className="text-xs text-slate-500 font-medium">
//                     Backup your tasks, profile XP, and notes locally.
//                   </p>
//                 </div>
//               </div>

//               <motion.div animate={{ rotate: openSection === "backup" ? 180 : 0 }}>
//                 <ChevronDown size={20} className="text-slate-400" />
//               </motion.div>
//             </button>

//             <AnimatePresence>
//               {openSection === "backup" && (
//                 <motion.div
//                   initial={{ height: 0, opacity: 0 }}
//                   animate={{ height: "auto", opacity: 1 }}
//                   exit={{ height: 0, opacity: 0 }}
//                   className="px-6 pb-6 pt-2 border-t border-slate-100 space-y-6 text-sm text-slate-700"
//                 >
//                   {/* Explanation Note */}
//                   <div className="bg-orange-50 p-4 rounded-2xl border border-orange-200 text-xs text-orange-900 space-y-1">
//                     <p className="font-bold">⚠️ Important Storage Note:</p>
//                     <p>
//                       LevelUp stores all your data directly inside your web browser's <code className="bg-orange-200/60 px-1 py-0.5 rounded font-mono font-bold">localStorage</code>. Clearing your browser cache or site data without exporting first will erase your progress.
//                     </p>
//                   </div>

//                   {/* Export Section */}
//                   <div className="space-y-3">
//                     <h4 className="font-black text-slate-900 flex items-center gap-2 text-sm">
//                       <Download size={16} className="text-orange-600" />
//                       <span>1. Exporting Your Data (Backup)</span>
//                     </h4>
//                     <p className="text-xs text-slate-600 leading-relaxed">
//                       Clicking the button below compiles all your tasks, level progression, and notes into a secure JSON file downloaded directly to your device.
//                     </p>
//                     <button
//                       onClick={handleExport}
//                       className="cursor-pointer bg-black text-white hover:bg-orange-600 transition-colors px-5 py-3 rounded-2xl text-xs font-black flex items-center gap-2 shadow-sm"
//                     >
//                       <Download size={15} />
//                       <span>Download Backup JSON File</span>
//                     </button>

//                     {exportSuccess && (
//                       <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 bg-emerald-50 p-3 rounded-xl border border-emerald-200">
//                         <CheckCircle2 size={16} />
//                         <span>Backup file successfully downloaded!</span>
//                       </div>
//                     )}
//                   </div>

//                   <hr className="border-slate-100" />

//                   {/* Import Section */}
//                   <div className="space-y-3">
//                     <h4 className="font-black text-slate-900 flex items-center gap-2 text-sm">
//                       <Upload size={16} className="text-orange-600" />
//                       <span>2. Importing Your Data (Restore)</span>
//                     </h4>
//                     <p className="text-xs text-slate-600 leading-relaxed">
//                       Restore your data by uploading a previously saved backup JSON file, or paste your JSON configuration text directly below.
//                     </p>

//                     {/* File Upload Input */}
//                     <div>
//                       <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
//                         Upload Backup File (.json)
//                       </label>
//                       <input
//                         type="file"
//                         accept=".json"
//                         onChange={handleFileUpload}
//                         className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-orange-100 file:text-orange-700 hover:file:bg-orange-200 cursor-pointer"
//                       />
//                     </div>

//                     {/* Textarea for JSON payload */}
//                     <form onSubmit={handleImport} className="space-y-3">
//                       <div>
//                         <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
//                           Or Paste JSON Code Here
//                         </label>
//                         <textarea
//                           rows={4}
//                           value={importDataText}
//                           onChange={(e) => setImportDataText(e.target.value)}
//                           placeholder='{"tasks": "...", "profile": "..."}'
//                           className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 font-mono text-xs outline-none focus:ring-2 focus:ring-orange-500 resize-none"
//                         />
//                       </div>

//                       <button
//                         type="submit"
//                         className="cursor-pointer bg-slate-900 text-white hover:bg-orange-600 transition-colors px-5 py-3 rounded-2xl text-xs font-black flex items-center gap-2 shadow-sm"
//                       >
//                         <Upload size={15} />
//                         <span>Import & Overwrite Data</span>
//                       </button>
//                     </form>

//                     {importStatus && (
//                       <div className={`flex items-center gap-2 text-xs font-bold p-3 rounded-xl border ${importStatus.success ? "text-emerald-600 bg-emerald-50 border-emerald-200" : "text-red-600 bg-red-50 border-red-200"}`}>
//                         {importStatus.success ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
//                         <span>{importStatus.message}</span>
//                       </div>
//                     )}
//                   </div>

//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </motion.div>

//           {/* === Issue 2: General FAQ Placeholder === */}
//           <motion.div 
//             initial={{ opacity: 0, y: 15 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.05 }}
//             className="bg-white rounded-3xl border-2 border-black shadow-md overflow-hidden"
//           >
//             <button
//               onClick={() => setOpenSection(openSection === "faq" ? "" : "faq")}
//               className="w-full p-6 flex items-center justify-between text-left cursor-pointer bg-white hover:bg-orange-50/50 transition-colors"
//             >
//               <div className="flex items-center gap-3">
//                 <div className="p-3 bg-orange-100 text-orange-600 rounded-2xl">
//                   <HelpCircle size={22} />
//                 </div>
//                 <div>
//                   <h3 className="text-base sm:text-lg font-black text-slate-900">
//                     How do XP and Levels Work?
//                   </h3>
//                   <p className="text-xs text-slate-500 font-medium">
//                     Understanding your experience progression system.
//                   </p>
//                 </div>
//               </div>

//               <motion.div animate={{ rotate: openSection === "faq" ? 180 : 0 }}>
//                 <ChevronDown size={20} className="text-slate-400" />
//               </motion.div>
//             </button>

//             <AnimatePresence>
//               {openSection === "faq" && (
//                 <motion.div
//                   initial={{ height: 0, opacity: 0 }}
//                   animate={{ height: "auto", opacity: 1 }}
//                   exit={{ height: 0, opacity: 0 }}
//                   className="px-6 pb-6 pt-2 border-t border-slate-100 text-xs sm:text-sm text-slate-600 space-y-3 leading-relaxed"
//                 >
//                   <p>
//                     Every time you complete a task in your quest log, you gain experience points (<strong className="text-orange-600">XP</strong>). 
//                   </p>
//                   <ul className="list-disc pl-4 space-y-1 font-medium text-slate-700">
//                     <li>Completing a task awards <strong className="text-slate-900">+50 XP</strong>.</li>
//                     <li>Unchecking a completed task subtracts <strong className="text-slate-900">50 XP</strong>.</li>
//                     <li>For every <strong className="text-slate-900">1,000 XP</strong> accumulated, your overall user level increases by 1 level automatically.</li>
//                   </ul>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </motion.div>

//         </div>

//       </div>
//     </div>
//   );
// }


// newer
// src/components/Help.jsx
// @ts-nocheck
import React, { useState } from "react";
import { 
  HelpCircle, 
  Download, 
  Upload, 
  HardDrive, 
  AlertTriangle, 
  CheckCircle2, 
  ChevronDown, 
  Sparkles,
  ArrowLeft,
  Copy,
  Check
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";


export default function Help() {
  const [openSection, setOpenSection] = useState("backup");
  const [exportSuccess, setExportSuccess] = useState(false);
  const [importDataText, setImportDataText] = useState("");
  const [importStatus, setImportStatus] = useState(null);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const aiPromptTemplate = `Convert the following raw user data/lists into a valid JSON backup format for my LevelUp web app. 

The exact required JSON structure and data types must be:
{
  "tasks": "[{\\\"id\\\":\\\"1785089142943\\\",\\\"title\\\":\\\"Task name here\\\",\\\"status\\\":\\\"pending\\\",\\\"xp\\\":100,\\\"frequency\\\":\\\"daily\\\",\\\"is_repetitive\\\":false,\\\"is_daily_challenge\\\":false}]",
  "profile": "{\\\"xp\\\":0}",
  "notes": "[{\\\"id\\\":\\\"1785085493547\\\",\\\"message\\\":\\\"Note message here\\\",\\\"created_at\\\":\\\"2026-07-26T17:04:53.547Z\\\"}]",
  "goals": "[{\\\"id\\\":\\\"1785086188377\\\",\\\"goal_title\\\":\\\"Goal name\\\",\\\"description\\\":\\\"Description here\\\",\\\"period\\\":\\\"day\\\",\\\"reason\\\":\\\"\\\",\\\"is_completed\\\":false,\\\"created_at\\\":\\\"2026-07-26T17:16:28.377Z\\\"}]",
  "exportDate": "2026-07-26T18:27:06.723Z"
}

Rules:
1. Note that the values for "tasks", "profile", "notes", and "goals" are themselves **JSON-encoded stringified arrays/objects** (escaped JSON strings), not direct raw arrays.
2. Replace the sample contents with the user's data while keeping this exact serialization format.
3. Return ONLY the final JSON block with no extra explanation or conversational text.`;

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(aiPromptTemplate);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 3000);
  };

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

  return (
    <div className="min-h-screen bg-orange-200 text-black font-montserrat relative pt-6 pb-24 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto space-y-6">

        {/* === Header Card === */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-black text-white p-6 sm:p-8 rounded-3xl shadow-xl border-2 border-black relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-2">
            <a 
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-400 hover:text-white transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back to Home</span>
            </a>
            <div className="flex items-center gap-1.5 bg-orange-500/20 text-orange-400 px-3 py-1 rounded-full text-xs font-bold border border-orange-500/30">
              <Sparkles size={14} />
              <span>Guide & FAQ</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black tracking-tight mb-2">
            Help & <span className="text-orange-500">Support.</span>
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm">
            Find instructions on how to manage your local data, backups, and workspace settings.
          </p>
        </motion.div>

        {/* === Accordion Sections === */}
        <div className="space-y-4">

          {/* === Issue 1: Import / Export Data === */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl border-2 border-black shadow-md overflow-hidden"
          >
            <button
              onClick={() => setOpenSection(openSection === "backup" ? "" : "backup")}
              className="w-full p-6 flex items-center justify-between text-left cursor-pointer bg-white hover:bg-orange-50/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="p-3 bg-orange-100 text-orange-600 rounded-2xl">
                  <HardDrive size={22} />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-slate-900">
                    How to Import & Export Your Browser Data
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    Backup your tasks, profile XP, and notes locally.
                  </p>
                </div>
              </div>

              <motion.div animate={{ rotate: openSection === "backup" ? 180 : 0 }}>
                <ChevronDown size={20} className="text-slate-400" />
              </motion.div>
            </button>

            <AnimatePresence>
              {openSection === "backup" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-6 pb-6 pt-2 border-t border-slate-100 space-y-6 text-sm text-slate-700"
                >
                  {/* Explanation Note */}
                  <div className="bg-orange-50 p-4 rounded-2xl border border-orange-200 text-xs text-orange-900 space-y-1">
                    <p className="font-bold">⚠️ Important Storage Note:</p>
                    <p>
                      LevelUp stores all your data directly inside your web browser's <code className="bg-orange-200/60 px-1 py-0.5 rounded font-mono font-bold">localStorage</code>. Clearing your browser cache or site data without exporting first will erase your progress.
                    </p>
                  </div>

                  {/* Export Section */}
                  <div className="space-y-3">
                    <h4 className="font-black text-slate-900 flex items-center gap-2 text-sm">
                      <Download size={16} className="text-orange-600" />
                      <span>1. Exporting Your Data (Backup)</span>
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Clicking the button below compiles all your tasks, level progression, and notes into a secure JSON file downloaded directly to your device.
                    </p>
                    <button
                      onClick={handleExport}
                      className="cursor-pointer bg-black text-white hover:bg-orange-600 transition-colors px-5 py-3 rounded-2xl text-xs font-black flex items-center gap-2 shadow-sm"
                    >
                      <Download size={15} />
                      <span>Download Backup JSON File</span>
                    </button>

                    {exportSuccess && (
                      <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 bg-emerald-50 p-3 rounded-xl border border-emerald-200">
                        <CheckCircle2 size={16} />
                        <span>Backup file successfully downloaded!</span>
                      </div>
                    )}
                  </div>

                  <hr className="border-slate-100" />

                  {/* AI Conversion Prompt Helper Section */}
                  <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                    <div className="flex items-center justify-between">
                      <h4 className="font-black text-slate-900 flex items-center gap-2 text-xs uppercase tracking-wider">
                        <Sparkles size={14} className="text-orange-600" />
                        <span>AI Conversion Prompt Generator</span>
                      </h4>
                      <button
                        onClick={handleCopyPrompt}
                        className="cursor-pointer bg-white text-slate-800 hover:bg-orange-500 hover:text-white transition-all px-3 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1.5 border border-slate-200 shadow-sm"
                      >
                        {copiedPrompt ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                        <span>{copiedPrompt ? "Copied Prompt!" : "Copy Prompt"}</span>
                      </button>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      Want an AI to convert your raw notes, tasks, or old data lists into the exact required format? Copy and feed this prompt to any LLM:
                    </p>

                    <pre className="bg-slate-900 text-slate-200 p-3 rounded-xl text-[10px] font-mono overflow-x-auto max-h-40 whitespace-pre-wrap select-all">
                      {aiPromptTemplate}
                    </pre>
                  </div>

                  <hr className="border-slate-100" />

                  {/* Import Section */}
                  <div className="space-y-3">
                    <h4 className="font-black text-slate-900 flex items-center gap-2 text-sm">
                      <Upload size={16} className="text-orange-600" />
                      <span>2. Importing Your Data (Restore)</span>
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Restore your data by uploading a previously saved backup JSON file, or paste your JSON configuration text directly below.
                    </p>

                    {/* File Upload Input */}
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

                    {/* Textarea for JSON payload */}
                    <form onSubmit={handleImport} className="space-y-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                          Or Paste JSON Code Here
                        </label>
                        <textarea
                          rows={4}
                          value={importDataText}
                          onChange={(e) => setImportDataText(e.target.value)}
                          placeholder='{"tasks": "[...]", "profile": "{...}"}'
                          className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 font-mono text-xs outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="cursor-pointer bg-slate-900 text-white hover:bg-orange-600 transition-colors px-5 py-3 rounded-2xl text-xs font-black flex items-center gap-2 shadow-sm"
                      >
                        <Upload size={15} />
                        <span>Import & Overwrite Data</span>
                      </button>
                    </form>

                    {importStatus && (
                      <div className={`flex items-center gap-2 text-xs font-bold p-3 rounded-xl border ${importStatus.success ? "text-emerald-600 bg-emerald-50 border-emerald-200" : "text-red-600 bg-red-50 border-red-200"}`}>
                        {importStatus.success ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
                        <span>{importStatus.message}</span>
                      </div>
                    )}
                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* === Issue 2: General FAQ Placeholder === */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="bg-white rounded-3xl border-2 border-black shadow-md overflow-hidden"
          >
            <button
              onClick={() => setOpenSection(openSection === "faq" ? "" : "faq")}
              className="w-full p-6 flex items-center justify-between text-left cursor-pointer bg-white hover:bg-orange-50/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="p-3 bg-orange-100 text-orange-600 rounded-2xl">
                  <HelpCircle size={22} />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-slate-900">
                    How do XP and Levels Work?
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    Understanding your experience progression system.
                  </p>
                </div>
              </div>

              <motion.div animate={{ rotate: openSection === "faq" ? 180 : 0 }}>
                <ChevronDown size={20} className="text-slate-400" />
              </motion.div>
            </button>

            <AnimatePresence>
              {openSection === "faq" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-6 pb-6 pt-2 border-t border-slate-100 text-xs sm:text-sm text-slate-600 space-y-3 leading-relaxed"
                >
                  <p>
                    Every time you complete a task in your quest log, you gain experience points (<strong className="text-orange-600">XP</strong>). 
                  </p>
                  <ul className="list-disc pl-4 space-y-1 font-medium text-slate-700">
                    <li>Completing a task awards <strong className="text-slate-900">+50 XP</strong>.</li>
                    <li>Unchecking a completed task subtracts <strong className="text-slate-900">50 XP</strong>.</li>
                    <li>For every <strong className="text-slate-900">1,000 XP</strong> accumulated, your overall user level increases by 1 level automatically.</li>
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>

      </div>
    </div>
  );
}
