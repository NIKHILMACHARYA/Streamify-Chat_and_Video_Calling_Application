# 🌐 Streamify — Language Exchange Platform

A full-stack real-time **chat & video calling** application that connects language learners with native speakers worldwide. Built with a modern dark glassmorphism UI, animated WebGL background effects, and an integrated in-chat translator.

![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![React](https://img.shields.io/badge/react-19.2.0-61DAFB.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

---

## ✨ Features

### 🔐 Authentication
- JWT-based auth stored in HTTP-only cookies
- Password hashing with bcrypt
- Protected routes with auth middleware

### 👤 User Onboarding
- Profile setup with native language + learning language selection
- Profile picture and bio support
- Language flag badges throughout the UI

### 🏠 Home & Discovery
- Smart user recommendations based on language goals
- Friend request system (send / accept / reject)
- Real-time notifications page
- Unified gradient-banner card design across all pages

### 👥 Friends Page
- Dedicated `/friends` route
- Hero banner with stats (total friends, online count, languages)
- Search/filter friends in real time
- Glass-morphism cards with Message & Video Call shortcuts

### 💬 Real-time Chat (Stream Chat SDK)
- One-on-one messaging with history and persistence
- Typing indicators, read receipts, thread support
- Emoji picker, file/image attachments (`+` button)
- **Built-in Translator panel** above the message input
  - 24 languages, swap button, one-click "Use" to paste translation into the chat box

### 📹 HD Video Calls (Stream Video SDK)
- Peer-to-peer HD video and audio
- Mute / camera toggle / hang up controls
- Video call link sent automatically into chat

### 🎨 Landing Page
- Animated **Canvas 2D floating wave-lines** background (violet → pink → cyan)
- Dark `#030303` base with dot-grid texture
- Glass-morphism cards and modals
- Live chat + video mockups, stats bar, features grid, testimonials, CTA
- Sticky glass navbar

### 🌗 Theming
- 20+ DaisyUI themes via theme selector
- Smooth transitions

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, React Router v7 |
| Styling | TailwindCSS, DaisyUI |
| State / Data | TanStack Query (React Query), Zustand |
| Chat | Stream Chat SDK + React SDK |
| Video | Stream Video React SDK |
| Animations | Canvas 2D (custom FloatingLines component) |
| HTTP | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT, bcrypt, cookie-parser |
| Notifications | React Hot Toast |
| Icons | Lucide React |

---

## 📁 Project Structure

```
ChatApp/
├── backend/
│   └── src/
│       ├── controllers/
│       │   ├── auth.controller.js
│       │   ├── chat.controller.js
│       │   └── user.controller.js
│       ├── models/
│       │   ├── User.js
│       │   └── FriendRequest.js
│       ├── routes/
│       │   ├── auth.route.js
│       │   ├── chat.route.js
│       │   └── user.route.js
│       ├── middleware/
│       │   └── auth.middleware.js
│       ├── lib/
│       │   ├── db.js
│       │   └── stream.js
│       └── server.js
│
└── frontend/
    └── src/
        ├── components/
        │   ├── CustomMessageInput.jsx   ← Translator + Stream input
        │   ├── FloatingLines.jsx        ← Animated canvas background
        │   ├── ChatSidebar.jsx
        │   ├── Sidebar.jsx
        │   ├── Navbar.jsx
        │   ├── FriendCard.jsx
        │   └── ...
        ├── pages/
        │   ├── LandingPage.jsx
        │   ├── HomePage.jsx
        │   ├── ChatPage.jsx
        │   ├── CallPage.jsx
        │   ├── FriendsPage.jsx
        │   ├── NotificationsPage.jsx
        │   ├── OnboardingPage.jsx
        │   ├── LoginPage.jsx
        │   └── SignUpPage.jsx
        ├── hooks/
        ├── lib/
        │   ├── api.js
        │   └── axios.js
        └── store/
```

---

## 🚀 Local Development

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (or local MongoDB)
- [Stream.io](https://getstream.io) account (free tier works)

### 1 — Clone
```bash
git clone https://github.com/your-username/chatapp.git
cd chatapp
```

### 2 — Backend setup
```bash
cd backend
npm install
```

Create `backend/.env`:
```env
PORT=5001
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
STREAM_API_KEY=your_stream_api_key
STREAM_API_SECRET=your_stream_api_secret
FRONTEND_URL=http://localhost:5173
```

```bash
npm run dev
```

### 3 — Frontend setup
```bash
cd frontend
npm install
```

Create `frontend/.env`:
```env
VITE_STREAM_API_KEY=your_stream_api_key
VITE_API_URL=http://localhost:5001
```

```bash
npm run dev
```

Frontend → `http://localhost:5173`  
Backend → `http://localhost:5001`

---

## 🌐 API Reference

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Get current user |
| POST | `/api/auth/onboarding` | Complete profile setup |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Recommended users |
| GET | `/api/users/friends` | My friends list |
| GET | `/api/users/friend-requests` | Incoming requests |
| GET | `/api/users/outgoing-friend-requests` | Sent requests |
| POST | `/api/users/friend-request/:id` | Send friend request |
| PUT | `/api/users/friend-request/:id/accept` | Accept request |

### Chat
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/chat/token` | Get Stream Chat token |

---

## ☁️ Deployment (Render)

### Backend — Web Service
| Setting | Value |
|---|---|
| Root Directory | `backend` |
| Build Command | `npm install` |
| Start Command | `node src/server.js` |

**Environment variables:**
```
MONGODB_URI, JWT_SECRET, STREAM_API_KEY, STREAM_API_SECRET,
PORT=5001, NODE_ENV=production, FRONTEND_URL=https://your-frontend.onrender.com
```

### Frontend — Static Site
| Setting | Value |
|---|---|
| Root Directory | `frontend` |
| Build Command | `npm install && npm run build` |
| Publish Directory | `dist` |

**Environment variables:**
```
VITE_STREAM_API_KEY=your_stream_api_key
VITE_API_URL=https://your-backend.onrender.com
```

> **Note:** MongoDB Atlas → Network Access → allow `0.0.0.0/0` for Render's dynamic IPs.

---

## 🔒 Security

- Passwords hashed with **bcrypt** (10 rounds)
- Auth tokens in **HTTP-only cookies** (XSS-safe)
- **CORS** locked to allowed origins only
- All private routes protected by `auth.middleware.js`
- `.env` files excluded via `.gitignore`

---

## 🤝 Contributing

1. Fork the repo
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit: `git commit -m "Add your feature"`
4. Push: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

MIT — see [LICENSE](LICENSE)

---

## 🙏 Acknowledgements

- [Stream.io](https://getstream.io) — Chat & Video SDKs
- [DaisyUI](https://daisyui.com) — UI components
- [TailwindCSS](https://tailwindcss.com) — Styling
- [MyMemory](https://mymemory.translated.net) — Free translation API
- [Lucide](https://lucide.dev) — Icons
