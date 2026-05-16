import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import MaterialsDashboard from "./pages/MaterialsDashboard";
import MaterialDetail from "./pages/MaterialDetail";
import QuizSession from "./pages/QuizSession";
import QuizHistory from "./pages/QuizHistory";

import LandingPage from "./pages/LandingPage";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public routes */}
          <Route path="/"         element={<LandingPage />} />
          <Route path="/login"    element={<Login />}       />
          <Route path="/register" element={<Register />}    />

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/materials" element={<MaterialsDashboard />} />
            <Route path="/materials/:id" element={<MaterialDetail />} />
            <Route path="/quiz/history" element={<QuizHistory />} />
            <Route path="/quiz/:sessionId" element={<QuizSession />} />
          </Route>

          {/* Default redirect to Landing Page if route not found */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
