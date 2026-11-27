<div align="center">

# 🎯 StudyBuddy

### The Developer Learning Ecosystem & Coding Practice Hub

*Transform YouTube playlists into structured learning workspaces, master DSA roadmaps with verified solutions, and track coding consistency in real time.*

<br/>

[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)

</div>

---

## 🚀 Overview

**StudyBuddy** unifies the modern software engineer's preparation journey into a single, distraction-free command center. Instead of juggling scattered browser tabs across YouTube, spreadsheets, and problem lists, StudyBuddy organizes your curriculum, code practice, and progress tracking:

1. **Course Video Workspace**: Turn any public YouTube playlist into an ad-free interactive course with automatic playback resume.
2. **Core CS Prep Hub**: Master foundational engineering topics across Operating Systems, DBMS, Computer Networks, and SQL 75.
3. **Interactive Practice Studio**: Solve top DSA sheets (Striver SDE 180, NeetCode 150, Striver A2Z) with verified LeetCode solutions, time/space complexity analysis, and 1-click platform submission forwarding.
4. **Consistency & Heatmap**: Track your daily coding activity, problems solved, and streak with a GitHub-style interactive heatmap.
5. **Theme Engine**: Complete dual-theme support with pure Obsidian Dark mode and crisp Modern Light mode.

---

## ⚡ Core Features

### 📺 1. Distraction-Free Video Workspace
* **YouTube Playlist Ingestion**: Paste any public playlist URL or ID to resolve video titles, durations, thumbnails, and ordered lessons.
* **Auto-Resume Playback**: Automatically saves and restores your exact playback position so you can resume where you left off.
* **Course Queue**: Clean, scrollable lesson queue with real-time completion checkmarks and progress bars.
* **Lesson Notes**: Built-in notepad per lesson to capture formulas, architectures, and interview takeaways.
* **Dynamic Playlist Re-sync**: Fetch new videos added to YouTube playlists without losing your personal progress or notes.

### 📚 2. Core CS Prep Hub
* **Syllabus Tracks**:
  * 🖥️ **Operating Systems**: Processes, threads, CPU scheduling, concurrency, virtual memory, and storage management.
  * 🗄️ **Database Management Systems**: Relational models, normalization, ACID properties, indexing, and transaction protocols.
  * 🌐 **Computer Networks**: OSI & TCP/IP models, HTTP/DNS, TCP flow/congestion control, routing, and subnetting.
  * 🔍 **SQL Interview 75**: Practical database querying curriculum covering aggregations, joins, window functions, and CTEs.
* **Topic Explorer**: Accordion module hierarchy with direct lesson reference links and module item counters.

### 🧩 3. DSA Practice Studio
* **Curated Master Sheets**:
  * 🏆 **Striver SDE 180**: 33 modules covering core patterns mapped directly to LeetCode.
  * 🎯 **NeetCode 150**: Essential coding interview patterns organized by topic.
  * 🌐 **Striver A2Z DSA**: End-to-end foundational to advanced problem roadmap.
  * 📊 **SQL 75 Practical**: Top practical SQL interview problems.
* **In-Studio Code Editor**: Multi-language support (Java 21, C++, Python 3.12, Node.js 20) with syntax highlighting and auto-resizing canvas.
* **Verified LeetCode Solutions**: Instant access to verified, accepted solutions with exact Time and Space complexities ($O(N)$, $O(1)$) and algorithmic breakdowns.
* **1-Click Judge Forwarding**: Shortcut (`Ctrl+Enter`) automatically copies code to clipboard and launches the target LeetCode problem.
* **Custom Sheet Importer**: Import your own custom coding roadmaps via direct paste or CSV.

### 📊 4. Streak & Activity Dashboard
* **GitHub-Style Contribution Heatmap**: Visualizes daily coding consistency over 365 days.
* **Streak Calculator**: Tracks active and all-time highest streaks with automatic daily activity logging.
* **Problem Distribution**: Solved metrics categorized by difficulty (Easy, Medium, Hard).

---

## 🛠️ Architecture & Tech Stack

```mermaid
flowchart TD
    User([👤 Engineer])

    subgraph FE ["🎨 Frontend (React 19 + Vite 8 + Tailwind CSS v4)"]
        direction TB
        UI1["Video Learning Studio"]
        UI2["Core CS Prep Hub"]
        UI3["DSA Practice Studio & Code Editor"]
        UI4["Activity Heatmap & Streak Dashboard"]
    end

    subgraph BE ["⚙️ Backend API (Node.js 20 + Express 5)"]
        direction TB
        API1["JWT Authentication & User Profiles"]
        API2["Practice & Roadmap Controller"]
        API3["Playlist & Progress Ingestion"]
        API4["Daily Activity & Streak Tracker"]
    end

    subgraph DB ["🗄️ Database (MongoDB)"]
        direction TB
        D1["Users & Profiles"]
        D2["UserCodingProgress & Custom Sheets"]
        D3["Playlists & Videos"]
        D4["DailyActivity Logs"]
    end

    subgraph EXT ["🌐 External Integrations"]
        direction TB
        E1["YouTube Data API v3"]
        E2["LeetCode Problem Catalog"]
    end

    User <--> FE
    FE <===>|REST API / Bearer JWT| BE
    BE <---> DB
    BE <---> EXT
```

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, Vite 8, Tailwind CSS v4, React Router DOM v7, Lucide Icons, Axios, React Hot Toast |
| **Backend** | Node.js 20, Express 5, Mongoose ODM 8, JWT, bcryptjs, CORS |
| **Database** | MongoDB (Local Compass or MongoDB Atlas Cloud) |
| **External APIs** | YouTube Data API v3, LeetCode Problem Catalog & Solutions |

---

## 📂 Project Structure

```text
StudyBuddy/
├── client/                     # Frontend Application (React 19 + Vite)
│   ├── public/                 # Favicons, webmanifest, and static assets
│   ├── src/
│   │   ├── api/                # Axios API instance with JWT interceptors
│   │   ├── components/         # Common, Layout, Modal, Playlist, and Practice components
│   │   ├── context/            # AuthContext & ThemeContext (Light / Dark)
│   │   ├── pages/              # Home, Dashboard, Practice, Prephub, YouTubeHub, Settings
│   │   └── utils/              # Time formatters, recent navigation, helpers
│   ├── package.json
│   └── vite.config.js
│
├── server/                     # Backend API Server (Node.js + Express 5)
│   ├── controllers/            # Auth, Dashboard, Playlist, Practice, Prephub, Settings, Video
│   ├── middleware/             # JWT auth, ownership verifiers, error handlers
│   ├── models/                 # User, Playlist, Video, UserCodingProgress, DailyActivity
│   ├── routes/                 # Express API routes (/api/*)
│   ├── services/               # YouTube API, Gemini sheets, LeetCode catalog loader
│   ├── data/                   # Embedded datasets (TUF, NeetCode, LeetCode solutions)
│   └── server.js               # Express application entrypoint
│
├── GUARDRAILS.md               # Safety, terminal execution, and teaching protocols
└── README.md                   # System documentation
```

---

## 🚀 Getting Started Locally

### Prerequisites
* **Node.js** (v18.x or v20.x recommended)
* **npm** (v9.x or later)
* **MongoDB** (Local instance or free MongoDB Atlas URI)
* **YouTube Data API v3 Key** (Optional, for importing new YouTube playlists)

### 1. Configure Backend Environment
Create a `.env` file inside `server/`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/studybuddy
JWT_SECRET=your_super_secret_jwt_key
YOUTUBE_API_KEY=your_google_youtube_api_key
```

### 2. Configure Frontend Environment
Create a `.env` file inside `client/`:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start Backend Server
```bash
cd server
npm install
npm run dev
```
*API will run on `http://localhost:5000`.*

### 4. Start Frontend Client
```bash
cd client
npm install
npm run dev
```
*Client will open on `http://localhost:5173`.*

---

## 🎯 Active Scope vs Deferred Scope

| Feature Area | Current Active Scope | Deferred Scope (Future Roadmap) |
|---|---|---|
| **Video Learning** | Playlist ingestion, auto-resume, queue list, lesson notes | Timestamp moments marker tabs |
| **DSA Sheets** | Striver SDE 180, NeetCode 150, Striver A2Z, SQL 75 | Codeforces rating ladder |
| **Solutions** | Verified LeetCode solutions with complexity & code editor | 3-tier multi-tab synthesizers (Brute/Better/Optimal) |
| **Theme** | Pure Obsidian Dark & Modern Light modes | Custom seasonal mascot skins |
| **Sync** | In-app 1-click platform forwarder & custom sheet importer | Companion Chrome Extension |

---

## 📜 License

Distributed under the **MIT License**.
