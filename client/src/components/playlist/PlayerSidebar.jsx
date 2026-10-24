import { useEffect, useRef } from "react";
import { ListOrdered } from "lucide-react";
import QueueVideoCard from "./QueueVideoCard";

export default function PlayerSidebar({
  videos = [],
  currentVideo,
  currentIndex = 0,
  onVideoSelect,
}) {
  const activeItemRef = useRef(null);

  // Auto-scroll active video into view in Queue
  useEffect(() => {
    if (activeItemRef.current) {
      activeItemRef.current.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [currentIndex]);

  return (
    <aside className="w-full lg:w-[380px] xl:w-[420px] shrink-0 border border-slate-200 dark:border-neutral-800/80 bg-white dark:bg-[#0B0C10] rounded-2xl overflow-hidden flex flex-col h-[520px] lg:h-[calc(100vh-140px)] max-h-[850px] shadow-xl shadow-black/5 dark:shadow-black/60 transition-colors">
      {/* Header */}
      <div className="p-3.5 border-b border-slate-200 dark:border-neutral-800 bg-slate-50/80 dark:bg-neutral-900/40 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <ListOrdered className="w-4 h-4 text-red-500 dark:text-red-400" />
          <h2 className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-neutral-100">
            Course Queue
          </h2>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-300 font-semibold border border-slate-300/60 dark:border-neutral-700/60">
          {currentIndex + 1} / {videos.length}
        </span>
      </div>

      {/* Videos Queue List */}
      <div className="flex-1 overflow-y-auto p-2.5 space-y-1.5 overscroll-contain">
        {videos.map((video, index) => {
          const isActive = video._id === currentVideo?._id;
          return (
            <div
              key={video._id}
              ref={isActive ? activeItemRef : null}
            >
              <QueueVideoCard
                video={video}
                index={index}
                isActive={isActive}
                onVideoSelect={onVideoSelect}
              />
            </div>
          );
        })}
      </div>
    </aside>
  );
}
