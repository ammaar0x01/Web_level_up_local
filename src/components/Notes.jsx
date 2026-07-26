// src/components/NotesApp.jsx
// @ts-nocheck
import React, { useState, useEffect, useRef } from "react";
import {
  Edit3,
  Trash2,
  CheckCircle,
  Plus,
  AlertTriangle,
  AlertCircle,
} from "lucide-react";
import { motion } from "framer-motion";

function formatNoteContent(text, highlight) {
  const parts = text.split(/(https?:\/\/[^\s]+|\*[^*]+\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("http")) {
      return (
        <a
          key={index}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline hover:text-blue-800"
        >
          {part}
        </a>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      const cleanText = part.slice(1, -1);
      return <strong key={index}>{highlightText(cleanText, highlight)}</strong>;
    }
    return highlightText(part, highlight);
  });
}

function highlightText(text, highlight) {
  if (!highlight.trim()) return text;
  const parts = text.split(new RegExp(`(${highlight})`, "gi"));
  return parts.map((part, index) =>
    part.toLowerCase() === highlight.toLowerCase() ? (
      <span key={index} className="bg-orange-500 text-white font-bold">
        {part}
      </span>
    ) : (
      part
    )
  );
}

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [message, setMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [isThreeColumns, setIsThreeColumns] = useState(true);

  const [editTaskModalOpen, setEditTaskModalOpen] = useState(false);
  const [activeEditingTask, setActiveEditingTask] = useState(null);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [taskPendingDeletion, setTaskPendingDeletion] = useState(null);

  const [statusModal, setStatusModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "error",
  });

  const inputRef = useRef(null);

  useEffect(() => {
    document.title = "Notes";
    const savedNotes = localStorage.getItem("local_notes");
    if (savedNotes) {
      try {
        setNotes(JSON.parse(savedNotes));
      } catch (e) {
        console.error("Failed to parse notes from localStorage", e);
      }
    }
  }, []);

  const saveToLocalStorage = (updatedNotes) => {
    setNotes(updatedNotes);
    localStorage.setItem("local_notes", JSON.stringify(updatedNotes));
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSearchTerm("");
        inputRef.current?.blur();
      }
      if (event.key === "/") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  function handleFormSubmit(e) {
    e.preventDefault();
    if (!message.trim()) {
      setStatusModal({
        isOpen: true,
        title: "Missing Content",
        message: "Please enter a note before adding it.",
        type: "error",
      });
      return;
    }

    const newNote = {
      id: Date.now().toString(),
      message: message.trim(),
      created_at: new Date().toISOString(),
    };

    saveToLocalStorage([newNote, ...notes]);
    setMessage("");
  }

  function executeUpdate(e) {
    e.preventDefault();
    if (!activeEditingTask) return;

    const updatedNotes = notes.map((note) =>
      note.id === activeEditingTask.id ? activeEditingTask : note
    );

    saveToLocalStorage(updatedNotes);
    setEditTaskModalOpen(false);
    setActiveEditingTask(null);
  }

  function executeDelete() {
    if (!taskPendingDeletion) return;
    const updatedNotes = notes.filter((n) => n.id !== taskPendingDeletion.id);
    saveToLocalStorage(updatedNotes);
    setDeleteModalOpen(false);
    setTaskPendingDeletion(null);
  }

  return (
    <div className="min-h-screen bg-orange-200 text-[#1a110e]">
      {/* === MODALS ========================================== */}
      {editTaskModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-3xl w-sm sm:w-2xl space-y-4">
            <h3 className="font-montserrat text-xl font-bold">Modify Note</h3>
            <textarea
              value={activeEditingTask?.message || ""}
              onChange={(e) =>
                setActiveEditingTask({
                  ...activeEditingTask,
                  message: e.target.value,
                })
              }
              className="w-full min-h-[200px] max-h-[300px] resize-y p-4 rounded-xl bg-orange-100/70 outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-montserrat font-normal text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setEditTaskModalOpen(false)}
                className="cursor-pointer py-2 bg-gray-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={executeUpdate}
                className="cursor-pointer py-2 bg-orange-500 text-white rounded-xl"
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
            <h3 className="text-lg font-bold font-montserrat">Delete this note?</h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setDeleteModalOpen(false)}
                className="cursor-pointer py-3 bg-gray-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={executeDelete}
                className="cursor-pointer py-3 bg-red-700 text-white rounded-xl"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {statusModal.isOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white p-8 rounded-3xl w-full max-w-xs text-center space-y-4 shadow-2xl">
            <div
              className={`mx-auto w-12 h-12 flex items-center justify-center rounded-full ${
                statusModal.type === "error" ? "bg-red-100 text-red-600" : "bg-emerald-100 text-emerald-600"
              }`}
            >
              {statusModal.type === "error" ? <AlertCircle size={24} /> : <CheckCircle size={24} />}
            </div>
            <h3 className="text-lg font-black font-montserrat">{statusModal.title}</h3>
            <p className="text-sm text-slate-500">{statusModal.message}</p>
            <button
              onClick={() => setStatusModal({ ...statusModal, isOpen: false })}
              className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
      {/* =================================================== */}

      <main className="max-w-5xl mx-auto p-6 pt-6">
        <div className="py-4 pb-4 text-center">
          <h2 className="text-7xl font-montserrat font-black py-4 pb-2">Notes</h2>
          <div className="flex justify-center mb-6">
            <div className="bg-orange-500 text-white px-4 py-1 rounded-full font-montserrat font-bold text-sm flex items-center gap-2">
              <span>{notes.length} {notes.length === 1 ? "Note" : "Notes"}</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleFormSubmit} className="mb-10 flex flex-col gap-3">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Add a new note..."
            className="w-full sm:w-[50vh] p-4 mx-auto min-h-[100px] max-h-[200px] resize-y rounded-xl border border-gray-200 bg-white focus:bg-orange-100 text-orange-900 focus:text-orange-800 text-sm outline-none focus:border-orange-700 placeholder-gray-500 focus:placeholder-gray-700 focus:ring-2 focus:ring-orange-500 transition-all"
          />
          <button
            type="submit"
            className="cursor-pointer font-montserrat bg-orange-100/10 hover:bg-orange-500 focus:bg-orange-600 text-orange-600 hover:text-white focus:text-white border border-orange-700 hover:border-orange-700 w-[150px] mx-auto py-3 px-6 rounded-xl transition-colors font-medium text-sm flex items-center justify-center gap-2 outline-none"
          >
            <Plus size={18} /> Add Note
          </button>
        </form>

        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setIsThreeColumns(!isThreeColumns)}
            className="hidden md:flex items-center justify-center bg-white p-4 rounded-xl shadow-sm text-orange-600 hover:bg-orange-50 cursor-pointer transition-colors w-[150px] mx-auto py-3 px-6 border border-orange-500"
          >
            {isThreeColumns ? "2 Columns" : "3 Columns"}
          </button>
        </div>

        <div className="flex justify-center w-full mb-8">
          <input
            ref={inputRef}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search notes"
            className="w-full p-4 rounded-xl text-center font-bold font-montserrat bg-white text-orange-900 outline-none transition-all shadow-sm"
          />
        </div>

        <div
          className={`grid gap-6 mb-10 transition-all duration-300 ${
            isThreeColumns ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1 md:grid-cols-2"
          }`}
        >
          {notes
            .filter((n) => n.message.toLowerCase().includes(searchTerm.toLowerCase()))
            .map((note) => (
              <DataItem
                key={note.id}
                task={note}
                onDelete={() => {
                  setTaskPendingDeletion(note);
                  setDeleteModalOpen(true);
                }}
                onEdit={() => {
                  setActiveEditingTask(note);
                  setEditTaskModalOpen(true);
                }}
                searchTerm={searchTerm}
              />
            ))}
        </div>
      </main>
    </div>
  );
}

function DataItem({ task, onDelete, onEdit, searchTerm }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 rounded-2xl border flex flex-col justify-between min-h-40 hover:ring-2 hover:ring-orange-500 transition-all bg-orange-50 border-orange-200 shadow-sm"
    >
      <h3 className="text-md font-montserrat font-medium whitespace-pre-wrap break-words">
        {formatNoteContent(task.message, searchTerm)}
      </h3>
      <div className="flex justify-end gap-1 mt-4">
        <button
          onClick={onEdit}
          className="p-2 hover:bg-black/5 rounded-full transition-colors cursor-pointer text-orange-600"
        >
          <Edit3 size={18} />
        </button>
        <button
          onClick={onDelete}
          className="p-2 hover:bg-black/5 rounded-full transition-colors cursor-pointer text-orange-600"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </motion.div>
  );
}
