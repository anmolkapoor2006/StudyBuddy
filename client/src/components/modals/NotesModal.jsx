import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { X, Save } from "lucide-react";
import api from "../../api/axios";

export default function NotesModal({
  isOpen,
  onClose,
  video,
  onNotesSaved,
}) {
  const [generalNotesText, setGeneralNotesText] = useState("");
  const [savingGeneral, setSavingGeneral] = useState(false);

  useEffect(() => {
    if (isOpen && video) {
      setGeneralNotesText(video.notes || "");
    }
  }, [isOpen, video]);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e) => {
      if (e.key === "Escape" && !savingGeneral) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, savingGeneral, onClose]);

  if (!isOpen || !video) return null;

  const handleSaveGeneralNotes = async () => {
    if (savingGeneral) return;

    try {
      setSavingGeneral(true);
      const res = await api.patch(`/videos/${video._id}/notes`, {
        notes: generalNotesText.trim(),
      });

      if (onNotesSaved) {
        onNotesSaved(res.data.video);
      }
      toast.success("Lesson notes saved.");
      onClose();
    } catch (err) {
      console.error("[Save Notes]", err.message);
      toast.error("Failed to save lesson notes.");
    } finally {
      setSavingGeneral(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-[#121214] p-5 sm:p-6 shadow-2xl flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-neutral-800 pb-3 mb-4">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-neutral-100 truncate max-w-[420px]">
              {video.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-neutral-400 mt-0.5">Lesson Notes</p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close notes modal"
            className="p-1.5 rounded-lg border border-slate-200 dark:border-neutral-800 bg-slate-100 dark:bg-neutral-900 text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col space-y-4">
          <textarea
            rows={8}
            value={generalNotesText}
            onChange={(e) => setGeneralNotesText(e.target.value)}
            placeholder="Write key takeaways, formulas, or concepts for this lesson..."
            className="w-full flex-1 resize-none rounded-xl border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-950 p-3.5 text-xs sm:text-sm text-slate-900 dark:text-neutral-100 placeholder-slate-400 dark:placeholder-neutral-500 outline-none focus:border-red-500 transition-colors"
          />

          <div className="flex justify-end gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 dark:border-neutral-800 bg-slate-100 dark:bg-neutral-900 px-4 py-2 text-xs font-medium text-slate-700 dark:text-neutral-300 hover:bg-slate-200 dark:hover:bg-neutral-800 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={savingGeneral}
              onClick={handleSaveGeneralNotes}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#BA3C3C] to-[#E04D4D] hover:opacity-90 px-4 py-2 text-xs font-semibold text-white transition disabled:opacity-50 cursor-pointer shadow-md shadow-red-500/20"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{savingGeneral ? "Saving..." : "Save Notes"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
