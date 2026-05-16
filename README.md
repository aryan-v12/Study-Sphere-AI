# Study Sphere AI

An AI-powered learning platform that generates study materials, conducts quizzes, and tracks student progress using advanced AI summarization and question generation.

## 🎯 Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Material Management**: Upload and manage study materials (PDF, TXT)
- **AI-Powered Summarization**: Generate concise summaries using Groq API
- **Intelligent Quiz Generation**: Auto-generate questions from materials
- **Quiz Sessions**: Take interactive quizzes with real-time feedback
- **Progress Tracking**: Monitor learning progress over time
- **Responsive UI**: Modern, mobile-friendly interface with Tailwind CSS

## 🏗️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **React Router** - Navigation
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Recharts** - Data visualization

### Backend
- **Node.js & Express** - Server framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Groq SDK** - AI integration
- **Multer** - File uploads
- **Helmet** - Security headers
- **Express Rate Limit** - API protection

## 📋 Prerequisites

Before running the project, ensure you have:
- **Node.js** (v14+) and npm installed
- **MongoDB Atlas** account and connection URI
- **Groq API Key** (free tier available at https://console.groq.com)

## 🚀 Installation & Setup

### 1. Clone the repository
```bash
git clone <repository-url>
cd Study-Sphere_AI
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

Edit `.env` and add your credentials:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/studysphere
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
GROQ_API_KEY=gsk_your_key_here
```

Start the backend server:
```bash
npm run dev  # Development with nodemon
# or
npm start   # Production
```

The server will run on `http://localhost:5000`

### 3. Setup Frontend

```bash
cd client
npm install
```

Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

For development, you can leave `VITE_API_URL` empty (uses proxy). For production:
```env
VITE_API_URL=https://your-api-domain.com/api
```

Start the development server:
```bash
npm run dev
```

The client will run on `http://localhost:5173`

## 📚 Project Structure

```
Study-Sphere_AI/
├── client/                      # React frontend
│   ├── src/
│   │   ├── pages/              # Route pages
│   │   ├── components/         # Reusable components
│   │   ├── context/            # Auth context
│   │   ├── api/                # Axios config
│   │   └── App.jsx
│   ├── vite.config.js          # Vite configuration
│   └── package.json
│
├── server/                      # Express backend
│   ├── controllers/            # Business logic
│   ├── routes/                 # API routes
│   ├── models/                 # Mongoose schemas
│   ├── middleware/             # Auth & custom middleware
│   ├── config/                 # Database & multer config
│   ├── services/               # External services (AI, PDF)
│   ├── server.js               # Entry point
│   └── package.json
│
├── .gitignore
└── README.md
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Materials
- `GET /api/materials` - Get all materials
- `POST /api/materials` - Upload new material
- `GET /api/materials/:id` - Get material details
- `DELETE /api/materials/:id` - Delete material

### AI Services
- `POST /api/ai/summarize` - Generate summary from material
- `POST /api/ai/questions` - Generate quiz questions

### Quiz
- `POST /api/quiz/start` - Start a quiz session
- `POST /api/quiz/:sessionId/submit` - Submit quiz answers
- `GET /api/quiz/history` - Get quiz history

### Progress
- `GET /api/progress` - Get user progress stats
- `POST /api/progress/log` - Log learning activity

## 🔐 Security Features

- **JWT Authentication** with httpOnly cookies
- **Password Hashing** with bcryptjs (salt rounds: 12)
- **Rate Limiting** - 100 requests/15 min for general API, 20 requests/hour for AI
- **CORS Protection** with configurable origins
- **Helmet** security headers
- **Input Validation** with express-validator
- **Secure Cookie Settings** (httpOnly, Secure in production, SameSite)

## 🚀 Deployment

### Production Build

**Frontend:**
```bash
cd client
npm run build
# Output: dist/
```

**Backend:**
```bash
cd server
npm install --production
NODE_ENV=production node server.js
```

### Environment Variables for Production

Update `.env` with production values:
```env
NODE_ENV=production
CLIENT_URL=https://your-domain.com
MONGO_URI=production_mongodb_uri
JWT_SECRET=strong_random_secret_key
GROQ_API_KEY=your_api_key
```

### Deployment Platforms

**Recommended Options:**
- **Frontend**: Vercel, Netlify, GitHub Pages
- **Backend**: Heroku, Railway, Render, AWS EC2
- **Database**: MongoDB Atlas (cloud)

### Docker (Optional)

Create `Dockerfile` for containerized deployment:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY server/package*.json ./
RUN npm install --production
COPY server .
CMD ["npm", "start"]
```

## 📝 Environment Variables

### Backend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment | `development` or `production` |
| `MONGO_URI` | MongoDB connection | `mongodb+srv://...` |
| `JWT_SECRET` | JWT signing key | Random strong string |
| `JWT_EXPIRES_IN` | Token expiration | `7d` |
| `CLIENT_URL` | Frontend URL | `http://localhost:5173` |
| `GROQ_API_KEY` | Groq API key | `gsk_...` |

### Frontend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `https://api.domain.com` |

## 🧪 Testing

```bash
# Backend tests (if configured)
cd server
npm test

# Frontend tests (if configured)
cd client
npm test
```

## 🐛 Troubleshooting

### Connection Issues
- Ensure MongoDB URI is correct in `.env`
- Check if Groq API key is valid
- Verify CORS settings match your frontend URL

### Build Errors
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear cache: `npm cache clean --force`

### Port Already in Use
```bash
# Change port in .env or kill existing process
lsof -i :5000  # Find process on port 5000
kill -9 <PID>  # Kill the process
```

## 📄 License

This project is provided as-is for educational purposes.

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -m "Add feature"`
3. Push to branch: `git push origin feature/your-feature`
4. Open a pull request

## 📧 Support

For issues or questions, please open an issue in the repository.

---

**Last Updated**: May 2026
