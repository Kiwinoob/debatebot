# DebateBot 🤖💬

DebateBot is an AI-powered debate platform where two AI personas debate a given topic. It features a modern, responsive frontend built with Next.js and a robust backend powered by FastAPI and Google's Gemini 2.0 Flash model.

## 🚀 Features

- **AI-on-AI Debates**: Watch two distinct AI personas (Pragmatist vs. Idealist) debate any topic.
- **Real-time Updates**: Arguments flow in real-time using WebSockets.
- **Vote & Summary**: Users can vote on the winner, and the AI generates a final summary of the debate.
- **Modern UI**: Built with Next.js 15, Tailwind CSS 4, and Framer Motion for smooth animations.

## 🛠️ Tech Stack

### Frontend

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **HTTP Client**: Axios

### Backend

- **Framework**: [FastAPI](https://fastapi.tiangolo.com/)
- **AI Model**: Google Gemini 2.0 Flash (`google-generativeai`)
- **Database**: PostgreSQL (Supabase) via SQLAlchemy
- **Real-time**: WebSockets

## 📦 Prerequisites

- Node.js (v18+)
- Python (v3.11+)
- A Supabase project (PostgreSQL database)
- Google AI Studio API Key

## ⚡ Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd debatebot
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd debatebot-backend
```

Create and activate a virtual environment:

```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file in `debatebot-backend/` and add your credentials:

```env
DATABASE_URL=postgresql://user:password@host:5432/postgres?sslmode=require
GOOGLE_API_KEY=your_gemini_api_key
FRONTEND_URL=http://localhost:3000
```

Run the server:

```bash
uvicorn app.main:app --reload
```

The backend will run at `http://localhost:8000`.

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd debatebot-frontend
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

The frontend will run at `http://localhost:3000`.

## 📂 Project Structure

```
debatebot/
├── debatebot-backend/      # FastAPI server
│   ├── app/
│   │   ├── main.py         # Entry point
│   │   ├── debate_engine.py # Gemini AI logic
│   │   ├── database.py     # DB connection
│   │   └── models.py       # SQLAlchemy models
│   └── requirements.txt
│
└── debatebot-frontend/     # Next.js application
    ├── app/
    │   ├── debate/[id]/    # Debate page
    │   ├── components/     # UI Components
    │   └── lib/            # Stores & API hooks
    └── package.json
```

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## 📄 License

[MIT](https://choosealicense.com/licenses/mit/)
