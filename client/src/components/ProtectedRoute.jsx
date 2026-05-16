import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = () => {
  const { user, loading } = useAuth();

  // Show loading spinner while checking session
  if (loading) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          {/* Animated logo mark */}
          <div className="relative w-14 h-14">
            <div className="absolute inset-0 rounded-full border-2 border-emerald/30 animate-ping" />
            <div className="absolute inset-2 rounded-full border-2 border-t-emerald border-r-transparent border-b-transparent border-l-transparent animate-spin" />
            <div className="absolute inset-4 rounded-full bg-emerald/20" />
          </div>
          <p className="text-dark-300 text-sm tracking-widest uppercase animate-pulse">
            Loading StudySphere...
          </p>
        </div>
      </div>
    );
  }

  // If not authenticated, redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Render nested routes
  return <Outlet />;
};

export default ProtectedRoute;
