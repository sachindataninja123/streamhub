# StreamHub 🎬

StreamHub is a full-stack, YouTube-style video sharing platform where users can upload, stream, like, comment on, and organize videos into playlists. It supports subscriptions, community posts, real-time notifications, and watch history — built as a complete social video experience.

🔗 Live: https://streamhub-frontend-8r5z.onrender.com/

## ✨ Features

- 🔐 **Authentication** — Secure JWT-based auth with hashed passwords (bcrypt), cookie-based sessions
- 📤 **Video Upload & Streaming** — Upload videos and thumbnails directly to Cloudinary
- 👍 **Likes** — Like videos, comments, and tweets/community posts
- 💬 **Comments** — Add and manage comments on videos
- 📂 **Playlists** — Create and manage custom playlists
- 🔔 **Real-Time Notifications** — Powered by Socket.IO
- 📡 **Subscriptions** — Subscribe to channels and see their content in a dedicated feed
- 🐦 **Community Posts (Tweets)** — Short text-based updates from creators
- ⏱️ **Watch Later** — Save videos to watch later
- 🕘 **Watch History** — Automatically tracks videos you've watched
- 👤 **Channel & Profile Pages** — View your videos, playlists, and channel stats
- 🔍 **Search** — Find videos across the platform

## 🛠️ Tech Stack

**Frontend**
- React (Vite)
- Redux Toolkit — state management
- Axios — API requests, organized via a dedicated API service layer
- Tailwind CSS — styling
- Socket.IO Client — real-time notifications

**Backend**
- Node.js + Express 5
- MongoDB with Mongoose
- `mongoose-aggregate-paginate-v2` — paginated aggregation queries
- JWT (`jsonwebtoken`) — authentication
- `bcryptjs` — password hashing
- `cookie-parser` — cookie/session handling
- `multer` — handling multipart form uploads
- `cloudinary` — video & image storage/CDN
- `socket.io` — real-time notifications
- `cors`, `dotenv`

## 📁 Project Structure

```
streamhub/
├── client/                      # React frontend (Vite)
│   ├── public/
│   └── src/
│       ├── api/                 # Axios instance & API service functions
│       ├── components/
│       ├── pages/
│       ├── store/                # Redux Toolkit slices & store config
│       ├── hooks/
│       └── App.jsx
│
├── backend/                      # Node/Express backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   │   ├── user.routes.js
│   │   ├── video.routes.js
│   │   ├── comment.routes.js
│   │   ├── Like.routes.js
│   │   ├── subscription.routes.js
│   │   ├── playList.routes.js
│   │   ├── tweet.routes.js
│   │   ├── notification.routes.js
│   │   ├── watchLater.routes.js
│   │   └── healthCheck.routes.js
│   ├── middleware/
│   ├── utils/                   # Cloudinary config, etc.
│   ├── app.js
│   └── index.js
│
├── .env.example
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- Cloudinary account (for video/image uploads)
- npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/streamhub.git
   cd streamhub
   ```

2. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Configure environment variables**

   Create a `.env` file inside `server/`:
   ```env
   PORT=8000
   MONGODB_URI=your_mongodb_connection_string
   CORS_ORIGIN=http://localhost:5173

   ACCESS_TOKEN_SECRET=your_access_token_secret
   ACCESS_TOKEN_EXPIRY=1d
   REFRESH_TOKEN_SECRET=your_refresh_token_secret
   REFRESH_TOKEN_EXPIRY=10d

   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

5. **Run the backend**
   ```bash
   cd server
   npm run dev
   ```

6. **Run the frontend**
   ```bash
   cd client
   npm run dev
   ```

7. Visit `http://localhost:5173` in your browser.

## 📡 API Overview

Base URL: `/api/v1`

| Route              | Description                                  |
|---------------------|-----------------------------------------------|
| `/users`            | Register, login, logout, refresh token, profile |
| `/videos`           | Upload, fetch, update, delete videos          |
| `/comments`         | Add, fetch, update, delete comments           |
| `/likes`            | Like/unlike videos, comments, tweets          |
| `/subscription`     | Subscribe/unsubscribe to channels             |
| `/playlists`        | Create and manage playlists                   |
| `/tweets`           | Create and manage community posts             |
| `/notifications`    | Fetch and manage real-time notifications      |
| `/watch-later`      | Add/remove videos from Watch Later            |
| `/healthcheck`      | API health check                              |

> Full endpoint-level documentation coming soon.

## 🔴 Real-Time Notifications

StreamHub uses **Socket.IO** to push live notifications to users — for example, when someone subscribes to their channel, likes their video, or comments on their content.

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m "Add some feature"`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the [MIT License](LICENSE).

## 📬 Contact

Have questions or suggestions? Feel free to open an issue.

---

⭐ If you like this project, consider giving it a star on GitHub!
