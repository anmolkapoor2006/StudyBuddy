import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Play,
  CheckCircle2,
  ArrowRight,
  Zap,
  BookOpen,
  Clock,
  Sun,
  Moon,
  Layers,
  ShieldCheck,
  Flame,
  FileText,
  BarChart3,
  Code2,
  Terminal,
  Cpu,
  Database,
  Globe,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Search,
  Volume2,
  Maximize2,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import Logo from "../components/common/Logo";

export default function Home() {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState("video");

  const pillars = [
    {
      id: "video",
      title: "Course Studio",
      icon: Play,
      shortDesc: "Distraction-Free Video Hub",
    },
    {
      id: "dsa",
      title: "DSA Roadmaps",
      icon: Code2,
      shortDesc: "4,500+ Curated Problems",
    },
    {
      id: "prephub",
      title: "CS Prephub",
      icon: BookOpen,
      shortDesc: "OS, DBMS, CN & SQL",
    },
    {
      id: "analytics",
      title: "Activity Heatmap",
      icon: BarChart3,
      shortDesc: "Streaks & Metrics",
    },
  ];

  const sheets = [
    {
      name: "Striver's SDE 180",
      count: "180 Problems",
      desc: "Top 33 patterns asked by Google, Amazon, Microsoft & Meta.",
      tag: "Top Tier",
      color: "border-amber-500/30 text-amber-500 bg-amber-500/10",
      link: "/practice",
    },
    {
      name: "Striver's A2Z DSA",
      count: "450+ Problems",
      desc: "From basic syntax & arrays to advanced graphs and dynamic programming.",
      tag: "Complete Path",
      color: "border-emerald-500/30 text-emerald-500 bg-emerald-500/10",
      link: "/practice",
    },
    {
      name: "NeetCode 150",
      count: "150 Problems",
      desc: "The definitive list of essential coding interview patterns.",
      tag: "Essential",
      color: "border-blue-500/30 text-blue-500 bg-blue-500/10",
      link: "/practice",
    },
    {
      name: "Striver A2Z DSA",
      count: "455 Problems",
      desc: "Complete step-by-step roadmap from basics to advanced data structures and algorithms.",
      tag: "Comprehensive",
      color: "border-purple-500/30 text-purple-500 bg-purple-500/10",
      link: "/practice",
    },
    {
      name: "SQL 75 Practical",
      count: "75 Problems",
      desc: "Comprehensive modules covering joins, window functions & aggregations.",
      tag: "Data & Backend",
      color: "border-rose-500/30 text-rose-500 bg-rose-500/10",
      link: "/practice",
    },
    {
      name: "Core CS Interview Hub",
      count: "4 Core Subjects",
      desc: "Operating Systems, DBMS, Computer Networks, and System Architecture.",
      tag: "Interview Prep",
      color: "border-cyan-500/30 text-cyan-500 bg-cyan-500/10",
      link: "/prephub",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-neutral-950 text-slate-900 dark:text-neutral-100 transition-colors duration-300 flex flex-col font-sans selection:bg-red-500/20 selection:text-red-500">
      {/* ── TOP NAVBAR ─────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/85 dark:bg-neutral-950/85 border-b border-slate-200/80 dark:border-neutral-800/80 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <Logo size="md" showText={true} />
          </Link>

          {/* Center Links matching README features */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-neutral-300">
            <Link to="/practice" className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
              DSA Roadmaps
            </Link>
            <Link to="/youtube" className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
              Course Studio
            </Link>
            <Link to="/prephub" className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
              CS Prephub
            </Link>
            <Link to="/dashboard" className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
              Analytics
            </Link>
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle (Light / Dark) */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-xl bg-slate-100 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 text-slate-600 dark:text-neutral-300 hover:text-red-600 dark:hover:text-red-400 transition-all cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            {user ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#BA3C3C] to-[#E04D4D] text-white text-sm font-semibold hover:shadow-lg hover:shadow-red-500/20 transition-all"
              >
                <span>Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#BA3C3C] to-[#E04D4D] text-white text-sm font-semibold shadow-md shadow-red-500/20 hover:shadow-red-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <span>Start Free</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ── HERO SECTION ────────────────────────────────────────────────── */}
      <main className="flex-1">
        <section className="relative pt-5 pb-16 md:pt-8 md:pb-24 overflow-hidden">
          {/* Subtle Ambient Light Cone */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[360px] bg-gradient-to-tr from-red-500/10 via-amber-500/10 to-transparent blur-3xl pointer-events-none rounded-full" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-5xl mx-auto leading-[1.12]">
              Master Coding Interviews & Courses in{" "}
              <span className="bg-gradient-to-r from-[#E04D4D] via-[#FF6E6E] to-[#FFA270] bg-clip-text text-transparent">
                One Unified Workspace
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-600 dark:text-neutral-400 max-w-3xl mx-auto leading-relaxed">
              No more jumping across YouTube tabs, spreadsheet trackers, and lost bookmarks. Import any playlist into an ad-free course studio with auto-resuming progress, conquer 4,500+ curated DSA roadmaps, and track your coding consistency with daily heatmaps.
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                to="/practice"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#BA3C3C] to-[#E04D4D] text-white font-semibold shadow-lg shadow-red-500/25 hover:shadow-red-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all text-sm"
              >
                <Code2 className="w-4 h-4" />
                <span>Explore 4,500+ DSA Problems</span>
              </Link>
              <Link
                to="/youtube"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-neutral-300 font-semibold hover:bg-slate-50 dark:hover:bg-neutral-800 transition-all text-sm shadow-xs"
              >
                <Play className="w-4 h-4 text-red-500" />
                <span>Open Video Studio</span>
              </Link>
            </div>

            {/* Highlights Bar */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-5 sm:gap-8 text-xs font-medium text-slate-500 dark:text-neutral-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Striver SDE 180 & A2Z
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> NeetCode 150 & SQL 75
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Verified LeetCode Solutions
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Core CS Prephub
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Activity Heatmaps
              </span>
            </div>

            {/* ── INTERACTIVE WORKSPACE TABS SHOWCASE ──────────────────────── */}
            <div className="mt-14 max-w-5xl mx-auto rounded-2xl bg-white dark:bg-neutral-900 border border-slate-200/90 dark:border-neutral-800 shadow-2xl overflow-hidden text-left">
              {/* Tab Selector Bar */}
              <div className="px-4 py-3 bg-slate-100/90 dark:bg-neutral-950/90 border-b border-slate-200 dark:border-neutral-800 flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-1 sm:gap-2">
                  {pillars.map((p) => {
                    const Icon = p.icon;
                    const isActive = activeTab === p.id;
                    return (
                      <button
                        key={p.id}
                        onClick={() => setActiveTab(p.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                          isActive
                            ? "bg-white dark:bg-neutral-800 text-red-600 dark:text-red-400 shadow-xs font-semibold"
                            : "text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{p.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tab 1: Video Course Studio */}
              {activeTab === "video" && (
                <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-neutral-800">
                  {/* Left: Video Player Pane (7 cols) */}
                  <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between bg-neutral-950 text-white min-h-[340px] relative overflow-hidden group">
                    {/* Simulated Code Lecture Background Overlay */}
                    <div className="absolute inset-0 p-6 opacity-15 select-none pointer-events-none font-mono text-[11px] leading-relaxed text-emerald-400 overflow-hidden">
                      <p>01 | <span className="text-purple-400">def</span> <span className="text-blue-400">fib_memo</span>(n, memo={"{}"}):</p>
                      <p>02 |     <span className="text-purple-400">if</span> n <span className="text-red-400">in</span> memo: <span className="text-purple-400">return</span> memo[n]</p>
                      <p>03 |     <span className="text-purple-400">if</span> n &lt;= <span className="text-amber-400">1</span>: <span className="text-purple-400">return</span> n</p>
                      <p>04 |     memo[n] = fib_memo(n - <span className="text-amber-400">1</span>) + fib_memo(n - <span className="text-amber-400">2</span>)</p>
                      <p>05 |     <span className="text-purple-400">return</span> memo[n]  <span className="text-slate-500"># O(N) Subproblems</span></p>
                      <p>06 | </p>
                      <p>07 | <span className="text-slate-500"># DAG Topo-sort State Transition Table</span></p>
                      <p>08 | dp = [<span className="text-amber-400">0</span>] * (n + <span className="text-amber-400">1</span>)</p>
                    </div>

                    {/* Gradient Vignette over code */}
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/70 to-transparent pointer-events-none" />

                    {/* Top Player Bar */}
                    <div className="relative z-10 flex items-start justify-between gap-3">
                      <div>
                        <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-white/10 backdrop-blur-md text-[11px] font-mono text-white/90 mb-2 border border-white/10">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                          <span>MIT 6.006 • Lecture 07</span>
                          <span className="text-white/40">•</span>
                          <span className="text-emerald-400 font-semibold">1080p 60fps</span>
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                          Dynamic Programming: Memoization & Subproblems
                        </h3>
                      </div>

                      <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-mono border border-emerald-500/30">
                        <ShieldCheck className="w-3 h-3 text-emerald-400" />
                        <span>Ad-Free</span>
                      </span>
                    </div>

                    {/* Center: Impressive Glowing Play Button linking to /login */}
                    <div className="my-auto py-6 relative z-10 flex flex-col items-center justify-center">
                      <Link
                        to="/login"
                        className="group/btn flex flex-col items-center gap-2.5 transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                      >
                        <div className="relative flex items-center justify-center">
                          {/* Pulsing Ambient Halo */}
                          <div className="absolute -inset-2 rounded-full bg-red-600/30 blur-md animate-pulse group-hover/btn:bg-red-500/50 transition-colors" />
                          {/* Main Button */}
                          <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-gradient-to-br from-[#BA3C3C] via-[#CD4343] to-[#E04D4D] flex items-center justify-center text-white shadow-2xl shadow-red-600/50 ring-2 ring-white/30 group-hover/btn:ring-white/60 transition-all">
                            <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-white text-white ml-1 drop-shadow-md" />
                          </div>
                        </div>
                      </Link>
                    </div>

                    {/* Bottom: Realistic Video Player Scrub & Control Bar */}
                    <div className="relative z-10 pt-3 border-t border-white/10 space-y-2">
                      {/* Video Seeker Timeline */}
                      <div className="relative w-full h-1.5 bg-white/20 rounded-full overflow-hidden cursor-pointer group/bar">
                        <div className="absolute left-0 top-0 bottom-0 bg-red-500 rounded-full w-[35.6%]" />
                        <div className="absolute left-[35.6%] top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-md -translate-x-1/2 opacity-0 group-hover/bar:opacity-100 transition-opacity" />
                      </div>

                      {/* Controls Row */}
                      <div className="flex items-center justify-between text-xs text-neutral-300 font-mono">
                        <div className="flex items-center gap-3">
                          <Link to="/login" className="hover:text-white transition-colors">
                            <Play className="w-3.5 h-3.5 fill-current" />
                          </Link>
                          <Volume2 className="w-3.5 h-3.5 text-neutral-400 hover:text-white cursor-pointer" />
                          <span className="text-[11px] text-neutral-400">
                            <strong className="text-white">18:34</strong> / 52:10
                          </span>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <span className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] text-neutral-300 font-bold">1.5x</span>
                          <span className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] text-neutral-300 font-bold">CC</span>
                          <Maximize2 className="w-3.5 h-3.5 text-neutral-400 hover:text-white cursor-pointer" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Interactive Lesson Sequence (5 cols) */}
                  <div className="lg:col-span-5 p-6 bg-slate-50/50 dark:bg-neutral-900/50 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-neutral-400">
                          Course Playlist Progress
                        </span>
                        <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                          14 / 24 Done (58%)
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="w-full bg-slate-200 dark:bg-neutral-800 h-1.5 rounded-full overflow-hidden mb-3.5">
                        <div className="bg-emerald-500 h-full w-[58%]" />
                      </div>

                      {/* Lesson Items */}
                      <div className="space-y-2">
                        <Link
                          to="/login"
                          className="p-2.5 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700/80 text-xs flex items-center justify-between hover:border-emerald-500/40 transition-colors block"
                        >
                          <div className="flex items-center gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span className="text-slate-700 dark:text-neutral-300 font-medium">05. Divide & Conquer • Merge Sort</span>
                          </div>
                          <span className="text-[10px] font-mono text-slate-400">38:12</span>
                        </Link>

                        <Link
                          to="/login"
                          className="p-2.5 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700/80 text-xs flex items-center justify-between hover:border-emerald-500/40 transition-colors block"
                        >
                          <div className="flex items-center gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span className="text-slate-700 dark:text-neutral-300 font-medium">06. Heaps & Priority Queues</span>
                          </div>
                          <span className="text-[10px] font-mono text-slate-400">44:20</span>
                        </Link>

                        {/* Active Item with Pulse Indicator */}
                        <Link
                          to="/login"
                          className="p-2.5 rounded-xl bg-red-500/10 dark:bg-red-500/15 border border-red-500/40 text-xs flex items-center justify-between shadow-xs block"
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="w-4 h-4 rounded-full bg-red-600 flex items-center justify-center shrink-0 shadow-sm shadow-red-500/50">
                              <Play className="w-2 h-2 text-white fill-white ml-0.5" />
                            </div>
                            <span className="font-semibold text-red-600 dark:text-red-400">
                              07. Dynamic Programming • Memoization
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                            <span className="text-[10px] font-mono font-bold text-red-600 dark:text-red-400">18:34</span>
                          </div>
                        </Link>

                        <Link
                          to="/login"
                          className="p-2.5 rounded-xl bg-white/60 dark:bg-neutral-800/40 border border-slate-200/60 dark:border-neutral-700/40 text-xs flex items-center justify-between opacity-70 hover:opacity-100 transition-opacity block"
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="w-3.5 h-3.5 rounded-full border border-slate-400 dark:border-neutral-600 shrink-0" />
                            <span className="text-slate-600 dark:text-neutral-400">08. Shortest Paths • Dijkstra</span>
                          </div>
                          <span className="text-[10px] font-mono text-slate-400">51:00</span>
                        </Link>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-200 dark:border-neutral-800 flex items-center justify-between">
                      <Link
                        to="/login"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 dark:text-red-400 hover:text-red-700 transition-colors"
                      >
                        <span>Open Video Workspace</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                      <span className="text-[11px] font-mono text-slate-400">~3h 15m remaining</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Curated DSA Roadmaps */}
              {activeTab === "dsa" && (
                <div className="p-6 bg-slate-50/50 dark:bg-neutral-900/50">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">Curated Coding Sheets & Roadmaps</h3>
                      <p className="text-xs text-slate-500 dark:text-neutral-400">Over 3,000+ problems mapped to official LeetCode judges</p>
                    </div>
                    <Link to="/practice" className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 dark:text-red-400 hover:underline">
                      <span>View All Sheets</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">Striver SDE 180</span>
                        <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-mono font-bold">180 Qs</span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-neutral-400">Arrays, Linked Lists, Trees, Graph, DP</p>
                      <div className="mt-3 w-full bg-slate-100 dark:bg-neutral-700 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-amber-500 h-full w-2/3" />
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">NeetCode 150</span>
                        <span className="px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-mono font-bold">150 Qs</span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-neutral-400">Blind 75 + Next Essential Interview Patterns</p>
                      <div className="mt-3 w-full bg-slate-100 dark:bg-neutral-700 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-blue-500 h-full w-4/5" />
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">Striver A2Z Sheet</span>
                        <span className="px-2 py-0.5 rounded-md bg-rose-500/10 text-rose-600 dark:text-rose-400 text-[10px] font-mono font-bold">455 Qs</span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-neutral-400">Step-by-step complete data structures mastery</p>
                      <div className="mt-3 w-full bg-slate-100 dark:bg-neutral-700 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-rose-500 h-full w-1/2" />
                      </div>
                    </div>
                  </div>
                </div>
              )}



              {/* Tab 4: Core CS Prephub */}
              {activeTab === "prephub" && (
                <div className="p-6 bg-slate-50/50 dark:bg-neutral-900/50">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">Core Computer Science Interview Syllabus</h3>
                      <p className="text-xs text-slate-500 dark:text-neutral-400">Curated question banks & study notes for technical rounds</p>
                    </div>
                    <Link to="/prephub" className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 dark:text-red-400 hover:underline">
                      <span>Open Prephub</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-center">
                      <Cpu className="w-5 h-5 text-red-500 mx-auto mb-1.5" />
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">Operating Systems</h4>
                      <p className="text-[10px] text-slate-500 dark:text-neutral-400 mt-0.5">Processes, Threads, Semaphores</p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-center">
                      <Database className="w-5 h-5 text-blue-500 mx-auto mb-1.5" />
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">DBMS & SQL</h4>
                      <p className="text-[10px] text-slate-500 dark:text-neutral-400 mt-0.5">ACID, Normalization, Indexing</p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-center">
                      <Globe className="w-5 h-5 text-emerald-500 mx-auto mb-1.5" />
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">Computer Networks</h4>
                      <p className="text-[10px] text-slate-500 dark:text-neutral-400 mt-0.5">OSI Model, TCP/IP, DNS, TLS</p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-center">
                      <Layers className="w-5 h-5 text-purple-500 mx-auto mb-1.5" />
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">System Architecture</h4>
                      <p className="text-[10px] text-slate-500 dark:text-neutral-400 mt-0.5">Caching, Load Balancing, CAP</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 5: Analytics & Heatmap */}
              {activeTab === "analytics" && (
                <div className="p-6 bg-slate-50/50 dark:bg-neutral-900/50">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">Activity Heatmap & Streak Engine</h3>
                      <p className="text-xs text-slate-500 dark:text-neutral-400">Keep your coding momentum alive with continuous tracking</p>
                    </div>
                    <Link to="/dashboard" className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 dark:text-red-400 hover:underline">
                      <span>View Live Dashboard</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="p-4 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Flame className="w-5 h-5 text-orange-500" />
                        <span className="text-sm font-bold text-slate-900 dark:text-white">32 Day Coding Streak</span>
                      </div>
                      <span className="text-xs font-mono text-emerald-500 font-bold">142 Problems Solved This Month</span>
                    </div>

                    {/* Simulated Heatmap Blocks */}
                    <div className="grid grid-cols-16 sm:grid-cols-24 gap-1 pt-2">
                      {Array.from({ length: 48 }).map((_, i) => {
                        const intensity = i % 5 === 0 ? "bg-emerald-600" : i % 3 === 0 ? "bg-emerald-500/70" : i % 2 === 0 ? "bg-emerald-500/40" : "bg-slate-200 dark:bg-neutral-700/50";
                        return <div key={i} className={`h-3 rounded-xs ${intensity}`} />;
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── ALL 6 PLATFORM ROADMAPS (FROM README) ────────────────────────── */}
        <section className="py-20 bg-white dark:bg-neutral-900/40 border-y border-slate-200/80 dark:border-neutral-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-xs font-mono uppercase tracking-wider text-red-600 dark:text-red-400 font-bold mb-2">
                Built-in Curated Roadmaps
              </h2>
              <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
                Everything Structured. Zero Guesswork.
              </p>
              <p className="mt-3 text-slate-600 dark:text-neutral-400 text-sm sm:text-base">
                Directly import your solved history or solve step-by-step with synchronized judge solutions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sheets.map((s, idx) => (
                <Link
                  key={idx}
                  to={s.link}
                  className="p-6 rounded-2xl bg-slate-50 dark:bg-neutral-900 border border-slate-200/90 dark:border-neutral-800 hover:border-red-500/40 transition-all duration-300 group hover:shadow-xl hover:shadow-red-500/5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold border ${s.color}`}>
                        {s.tag}
                      </span>
                      <span className="text-xs font-mono text-slate-400">{s.count}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                      {s.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-neutral-400 leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200 dark:border-neutral-800 flex items-center justify-between text-xs font-semibold text-red-600 dark:text-red-400">
                    <span>Explore Sheet</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── THE OLD WAY VS STUDYBUDDY WAY ──────────────────────────────── */}
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-xs font-mono uppercase tracking-wider text-red-600 dark:text-red-400 font-bold mb-2">
                Workflow Transformation
              </h2>
              <p className="text-3xl font-extrabold text-slate-900 dark:text-white">
                Stop Juggling 20 Browser Tabs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Old Way */}
              <div className="p-7 rounded-2xl bg-red-500/5 border border-red-500/20">
                <h3 className="text-base font-bold text-red-600 dark:text-red-400 mb-4 flex items-center gap-2">
                  <span>The Fragmented Journey</span>
                </h3>
                <ul className="space-y-3 text-xs text-slate-600 dark:text-neutral-400">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✕</span> YouTube algorithm lures you into shorts and recommendation rabbit holes.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✕</span> Spreadsheets for tracking DSA sheets that get abandoned after 2 weeks.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✕</span> Lost track of which video you watched or where you paused.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✕</span> Manual checkbox ticking after every LeetCode solve.
                  </li>
                </ul>
              </div>

              {/* StudyBuddy Way */}
              <div className="p-7 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
                <h3 className="text-base font-bold text-emerald-600 dark:text-emerald-400 mb-4 flex items-center gap-2">
                  <span>The StudyBuddy Ecosystem</span>
                </h3>
                <ul className="space-y-3 text-xs text-slate-600 dark:text-neutral-300">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold">✓</span> Ad-free YouTube playback with auto-resume and zero algorithmic noise.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold">✓</span> Striver SDE, NeetCode, SQL 75 & Striver A2Z sheets built right in.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold">✓</span> Smart auto-resume returns you directly to your exact course, video, and second.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold">✓</span> Integrated problem tracking (Solved, Starred, Revision) with one-click links to problems.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── CALL TO ACTION ────────────────────────────────────────────── */}
        <section className="py-16 bg-gradient-to-br from-[#BA3C3C] via-[#CD4343] to-[#E04D4D] text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready to Accelerate Your Developer Prep?
            </h2>
            <p className="mt-3 text-white/90 text-sm sm:text-base max-w-xl mx-auto">
              Join StudyBuddy today and turn disorganized study sessions into a high-retention engineering habit.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to={user ? "/dashboard" : "/signup"}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white text-slate-900 font-bold text-sm shadow-xl hover:bg-slate-100 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>Create Free Account</span>
                <ArrowRight className="w-4 h-4 text-red-600" />
              </Link>
              <Link
                to="/practice"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-black/20 hover:bg-black/30 border border-white/20 text-white font-semibold text-sm transition-all"
              >
                <span>Browse Practice Sheets</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ── COMPLETE FOOTER ──────────────────────────────────────────── */}
      <footer className="border-t border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 pt-16 pb-12 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main 4-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12">
            {/* Column 1: Brand & Detailed Mission (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <Link to="/" className="inline-block">
                <Logo size="md" showText={true} />
              </Link>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 leading-relaxed max-w-sm">
                StudyBuddy is an open-source, distraction-free developer learning ecosystem. Transform public YouTube courses into structured course studios, master 4,500+ curated interview problems, and maintain daily coding consistency.
              </p>

              {/* Creator Attribution Badge */}
              <div className="pt-2">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 text-xs">
                  <span className="text-slate-500 dark:text-neutral-400">Designed &amp; Developed by</span>
                  <span className="font-bold text-slate-900 dark:text-white">Anmol Kapoor</span>
                </div>
              </div>
            </div>

            {/* Column 2: Curated Roadmaps (2 cols) */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-slate-900 dark:text-white">
                DSA Roadmaps
              </h4>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-neutral-400">
                <li>
                  <Link to="/practice" className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
                    Striver SDE 180
                  </Link>
                </li>
                <li>
                  <Link to="/practice" className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
                    Striver A2Z DSA
                  </Link>
                </li>
                <li>
                  <Link to="/practice" className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
                    NeetCode 150
                  </Link>
                </li>
                <li>
                  <Link to="/practice" className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
                    Striver A2Z DSA
                  </Link>
                </li>
                <li>
                  <Link to="/practice" className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
                    SQL 75 Practical
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Course Studio & Core Theory (3 cols) */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-slate-900 dark:text-white">
                Studio &amp; Core CS
              </h4>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-neutral-400">
                <li>
                  <Link to="/youtube" className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
                    Ad-Free YouTube Studio
                  </Link>
                </li>
                <li>
                  <Link to="/youtube" className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
                    Custom Playlist Import
                  </Link>
                </li>
                <li>
                  <Link to="/prephub" className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
                    Operating Systems Prephub
                  </Link>
                </li>
                <li>
                  <Link to="/prephub" className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
                    DBMS &amp; Computer Networks
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard" className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
                    Activity Heatmap &amp; Streaks
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Platform & Open Source (2 cols) */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-slate-900 dark:text-white">
                Platform
              </h4>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-neutral-400">
                <li>
                  <Link to="/dashboard" className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
                    Launch Workspace
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
                    Sign In / Register
                  </Link>
                </li>
                <li>
                  <Link to="/settings" className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
                    Account Settings
                  </Link>
                </li>
                <li>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-red-600 dark:hover:text-red-400 transition-colors flex items-center gap-1"
                  >
                    <span>GitHub Repository</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
                <li>
                  <span className="text-[11px] font-mono text-slate-400 dark:text-neutral-500">
                    MIT Open Source
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright Sub-bar */}
          <div className="pt-8 border-t border-slate-200 dark:border-neutral-800 text-center text-xs text-slate-500 dark:text-neutral-400">
            <p>
              © {new Date().getFullYear()} StudyBuddy. Clean, distraction-free developer learning.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
