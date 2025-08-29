import { Navigate, Routes, Route } from "react-router-dom";
import { useAppSelector } from "../hooks/useRedux";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import CoursesPage from "../pages/CoursesPage";
import CourseDetailsPage from "../pages/CourseDetailsPage";
import Profile from "../pages/Profile";
import Settings from "../pages/Settings";
import NotFound from "../pages/NotFound";

interface PrivateRouteProps {
  element: React.ReactNode;
  allowedRoles?: ("admin" | "teacher" | "student")[];
  isAuthenticated: boolean;
  userRole?: string;
}

const PrivateRoute = ({
  element,
  allowedRoles,
  isAuthenticated,
  userRole,
}: PrivateRouteProps) => {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && userRole && !allowedRoles.includes(userRole as any)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{element}</>;
};

const AppRoutes = () => {
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path="/login"
        element={
          !isAuthenticated ? <Login /> : <Navigate to="/dashboard" replace />
        }
      />
      <Route
        path="/register"
        element={
          !isAuthenticated ? <Register /> : <Navigate to="/dashboard" replace />
        }
      />

      {/* Private Routes */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute
            element={<Dashboard />}
            isAuthenticated={isAuthenticated}
            userRole={user?.role}
          />
        }
      />
      <Route
        path="/courses"
        element={
          <PrivateRoute
            element={<CoursesPage />}
            isAuthenticated={isAuthenticated}
            userRole={user?.role}
          />
        }
      />
      <Route
        path="/courses/:id"
        element={
          <PrivateRoute
            element={<CourseDetailsPage />}
            isAuthenticated={isAuthenticated}
            userRole={user?.role}
          />
        }
      />
      <Route
        path="/profile"
        element={
          <PrivateRoute
            element={<Profile />}
            isAuthenticated={isAuthenticated}
            userRole={user?.role}
          />
        }
      />
      <Route
        path="/settings"
        element={
          <PrivateRoute
            element={<Settings />}
            isAuthenticated={isAuthenticated}
            userRole={user?.role}
          />
        }
      />

      {/* Admin Only Routes */}
      <Route
        path="/users"
        element={
          <PrivateRoute
            element={<div>Users Management</div>}
            allowedRoles={["admin"]}
            isAuthenticated={isAuthenticated}
            userRole={user?.role}
          />
        }
      />


      {/* Redirect Routes */}
      <Route
        path="/"
        element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />}
      />

      {/* 404 Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
