# Feedback Dashboard

A modern, responsive feedback management application built with React, shadcn/ui, and Node.js.

## Features

- ✨ **Modern UI/UX** - Built with shadcn/ui components and Tailwind CSS
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile devices
- 📊 **Analytics Dashboard** - View feedback statistics at a glance
- 💬 **Feedback Management** - Submit and view all feedback entries
- ⚡ **Fast & Lightweight** - Optimized for performance
- 🎨 **Beautiful Design** - Clean, professional, and sleek interface

## Tech Stack

### Frontend
- React 18
- Vite
- shadcn/ui
- Tailwind CSS
- Lucide React (Icons)

### Backend
- Node.js
- Express
- MongoDB (MongoDB Atlas)
- Mongoose

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or pnpm
- MongoDB Atlas account (or local MongoDB instance)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd feedback-dashboard
   ```

2. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd ../backend
   npm install
   ```

4. **Set up environment variables**

   Create a `.env` file in the `backend` directory:
   ```env
   MONGO_URI=your_mongodb_connection_string
   PORT=5000
   ```

5. **Start the development servers**

   Terminal 1 - Backend:
   ```bash
   cd backend
   npm run dev
   ```

   Terminal 2 - Frontend:
   ```bash
   cd frontend
   npm run dev
   ```

6. **Open your browser**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## Project Structure

```
feedback-dashboard/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/          # shadcn/ui components
│   │   │   ├── AnalyticsCards.jsx
│   │   │   ├── FeedbackForm.jsx
│   │   │   └── FeedbackTable.jsx
│   │   ├── lib/
│   │   │   └── utils.js     # Utility functions
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.mjs
├── backend/
│   ├── models/
│   │   └── Feedback.js
│   ├── routes/
│   │   └── feedback.js
│   ├── index.js
│   └── package.json
└── README.md
```

## API Endpoints

- `POST /api/feedback` - Submit new feedback
- `GET /api/feedback` - Get all feedbacks
- `GET /api/feedback/stats` - Get feedback statistics

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions to Render and GitHub.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the MIT License.

# Feedback-form
