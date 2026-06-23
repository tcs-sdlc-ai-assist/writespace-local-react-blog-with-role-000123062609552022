import { Routes, Route, useLocation } from 'react-router-dom';
import { isAuthenticated } from './utils/auth';
import PublicNavbar from './components/PublicNavbar';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Home from './pages/Home';
import ReadBlog from './pages/ReadBlog';
import WriteBlog from './pages/WriteBlog';
import AdminDashboard from './pages/AdminDashboard';
import UserManagement from './pages/UserManagement';

/** @type {string[]} Routes that show the public navbar instead of the authenticated one. */
const PUBLIC_PATHS = ['/', '/login', '/register'];

/**
 * App — root component for WriteSpace.
 *
 * Renders the appropriate navbar based on the current route and
 * authentication state, then delegates to the matched route element.
 * BrowserRouter is provided by main.jsx — this component must NOT
 * wrap itself in one.
 *
 * @returns {JSX.Element}
 */
function App() {
  const { pathname } = useLocation();
  const isPublicRoute = PUBLIC_PATHS.includes(pathname);

  return (
    <div className="min-h-screen bg-gray-50">
      {isPublicRoute ? <PublicNavbar /> : isAuthenticated() ? <Navbar /> : null}

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/blogs"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route
          path="/blog/:id"
          element={
            <ProtectedRoute>
              <ReadBlog />
            </ProtectedRoute>
          }
        />
        <Route
          path="/write"
          element={
            <ProtectedRoute>
              <WriteBlog />
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit/:id"
          element={
            <ProtectedRoute>
              <WriteBlog />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/users"
          element={
            <ProtectedRoute role="admin">
              <UserManagement />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
