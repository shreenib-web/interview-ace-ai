# InterviewAce AI

InterviewAce AI is a web app for preparing for developer interviews. You can browse a question bank, bookmark questions, take quizzes, track your progress on a dashboard, and generate new interview questions with AI (Groq).

## Features

- **Question bank**: interview questions for React, JavaScript, HTML, CSS, Node.js and SQL, with search and filters.
- **Accounts**: register and log in (email + password, JWT). Bookmarks and quiz results are saved to your account in MongoDB, so they follow you to any device.
- **Bookmarks**: save questions to review later.
- **Quiz**: multiple-choice quizzes for each technology (25 questions each), with a result screen.
- **Dashboard**: quizzes taken, average score, daily streak, a daily goal and a weekly score chart (built with Recharts), all from your saved quiz results.
- **AI interview**: pick a technology, a difficulty (Easy / Medium / Hard) and a count (5 or 10). The app then asks the Groq API to generate questions, each with an answer and a short explanation.

## Tech stack

| Layer    | Tools                                                    |
| -------- | -------------------------------------------------------- |
| Frontend | React 19, Vite, React Router, Tailwind CSS v4, lucide-react, Recharts |
| Backend  | Node.js, Express 5, MongoDB (Mongoose), JWT, bcrypt, Groq SDK |

## Project structure

```
interview-ace-ai/
├── src/                      # React frontend
│   ├── components/common/    # Landing page (Navbar, Hero, Features, HowItWorks, CTA, Footer)
│   ├── components/quiz/      # QuizCard, QuizResult
│   ├── data/                 # Question and quiz data for each technology
│   ├── features/dashboard/   # Dashboard page and widgets
│   ├── features/questions/   # Question bank and bookmarks
│   ├── hooks/                # useBookmarks
│   ├── layouts/              # DashboardLayout (sidebar + top bar)
│   ├── pages/quiz/           # Quiz page
│   ├── pages/aiInterview/    # AI interview page
│   └── routes/AppRoutes.jsx  # App routes
└── server/                   # Express backend
    ├── server.js             # App setup, CORS, routes
    ├── routes/aiRoutes.js
    ├── controllers/aiController.js   # Validates input and output
    └── services/groqService.js       # Builds the prompt and calls Groq
```

## Getting started

### Prerequisites

- Node.js 20 or newer
- A Groq API key from [console.groq.com](https://console.groq.com)
- A MongoDB connection string. A free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas) works.

### 1. Install dependencies

```bash
npm install
npm install --prefix server
```

### 2. Configure environment variables

Create a `server/.env` file. The backend reads its settings from this file.

```env
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=qwen/qwen3.8-27b   # optional, this is the default
PORT=5000                     # optional
CLIENT_URL=http://localhost:5173   # optional, the frontend origin allowed by CORS
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=a_long_random_secret_string
```

> `.env` files are in `.gitignore`. Never commit your API key.

### 3. Run the app

Start the backend and the frontend in two separate terminals:

```bash
# Terminal 1: backend (auto-reloads with nodemon)
npm run backend:dev

# Terminal 2: frontend
npm run dev
```

Open http://localhost:5173. The Vite dev server forwards `/api` requests to the backend at `http://localhost:5000`.

## Scripts

| Command               | What it does                          |
| --------------------- | ------------------------------------- |
| `npm run dev`         | Start the Vite dev server             |
| `npm run build`       | Build the frontend for production     |
| `npm run preview`     | Preview the production build          |
| `npm run lint`        | Run ESLint                            |
| `npm run server`      | Start the backend                     |
| `npm run backend:dev` | Start the backend with nodemon        |

## Routes

| Path            | Page              |
| --------------- | ----------------- |
| `/`             | Landing page      |
| `/dashboard`    | Dashboard         |
| `/questions`    | Question bank     |
| `/bookmarks`    | Bookmarked questions |
| `/quiz`         | Quiz              |
| `/ai-interview` | AI question generator |

## API

### `GET /api/health`

Health check. Returns `{ "status": "ok" }`.

### `POST /api/ai/generate`

Generates interview questions with Groq.

**Request body**

```json
{
  "technology": "React",
  "difficulty": "Medium",
  "count": 5
}
```

- `technology`: one of `React`, `JavaScript`, `HTML`, `CSS`, `Node.js`, `SQL`
- `difficulty`: one of `Easy`, `Medium`, `Hard`
- `count`: `5` or `10`

**Response**

```json
{
  "success": true,
  "questions": [
    {
      "question": "What is the virtual DOM?",
      "answer": "...",
      "explanation": "..."
    }
  ]
}
```

If the input is invalid, the API returns `400`. If generation fails, it returns `500`. Both include a `message` field.
