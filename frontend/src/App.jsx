import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { useContext } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AnimatedPage } from './components/AnimatedPage';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { GlobalBackButton } from './components/ui/GlobalBackButton';
import { Home } from './pages/Home';
import { Browse } from './pages/Browse';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { FAQ } from './pages/FAQ';
import { Universities } from './pages/Universities';
import Dashboard from './pages/dashboard/Dashboard';
import { UploadResource } from './pages/dashboard/UploadResource';
import { AdminLayout } from './components/layout/AdminLayout';
import { AdminOverview } from './pages/admin/AdminOverview';
import { AdminPending } from './pages/admin/AdminPending';
import { AdminReports } from './pages/admin/AdminReports';
import { AdminUsers } from './pages/admin/AdminUsers';
import { AdminResources } from './pages/admin/AdminResources';
import { AdminProfile } from './pages/admin/AdminProfile';
import ForumHome from './pages/forum/ForumHome';
import NewThread from './pages/forum/NewThread';
import ThreadDetail from './pages/forum/ThreadDetail';
import Groups from './pages/groups/Groups';
import GroupDetail from './pages/groups/GroupDetail';

// Private Route Component
const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  
  if (loading) return null; // or a loading spinner
  return user ? children : <Navigate to="/login" replace />;
};

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<AnimatedPage><Home /></AnimatedPage>} />
        <Route path="/about" element={<AnimatedPage><About /></AnimatedPage>} />
        <Route path="/contact" element={<AnimatedPage><Contact /></AnimatedPage>} />
        <Route path="/faq" element={<AnimatedPage><FAQ /></AnimatedPage>} />
        <Route path="/universities" element={<AnimatedPage><Universities /></AnimatedPage>} />
        <Route path="/browse" element={<AnimatedPage><Browse /></AnimatedPage>} />
        <Route path="/login" element={<AnimatedPage><Login /></AnimatedPage>} />
        <Route path="/register" element={<AnimatedPage><Register /></AnimatedPage>} />
        <Route 
          path="/dashboard" 
          element={
            <PrivateRoute>
              <AnimatedPage><Dashboard /></AnimatedPage>
            </PrivateRoute>
          } 
        />
        <Route
          path="/dashboard/upload"
          element={
            <PrivateRoute>
              <AnimatedPage><UploadResource /></AnimatedPage>
            </PrivateRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <AdminLayout />
            </PrivateRoute>
          }
        >
          <Route index element={<AnimatedPage><AdminOverview /></AnimatedPage>} />
          <Route path="pending" element={<AnimatedPage><AdminPending /></AnimatedPage>} />
          <Route path="reports" element={<AnimatedPage><AdminReports /></AnimatedPage>} />
          <Route path="users" element={<AnimatedPage><AdminUsers /></AnimatedPage>} />
          <Route path="resources" element={<AnimatedPage><AdminResources /></AnimatedPage>} />
          <Route path="profile" element={<AnimatedPage><AdminProfile /></AnimatedPage>} />
        </Route>
        <Route
          path="/forum"
          element={
            <PrivateRoute>
              <AnimatedPage><ForumHome /></AnimatedPage>
            </PrivateRoute>
          }
        />
        <Route
          path="/forum/new"
          element={
            <PrivateRoute>
              <AnimatedPage><NewThread /></AnimatedPage>
            </PrivateRoute>
          }
        />
        <Route
          path="/forum/:id"
          element={
            <PrivateRoute>
              <AnimatedPage><ThreadDetail /></AnimatedPage>
            </PrivateRoute>
          }
        />
        <Route
          path="/groups"
          element={
            <PrivateRoute>
              <AnimatedPage><Groups /></AnimatedPage>
            </PrivateRoute>
          }
        />
        <Route
          path="/groups/:id"
          element={
            <PrivateRoute>
              <AnimatedPage><GroupDetail /></AnimatedPage>
            </PrivateRoute>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

const AppLayout = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  if (isAdminRoute) {
    return <AnimatedRoutes />;
  }

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <AnimatedRoutes />
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <GlobalBackButton />
        <AppLayout />
      </Router>
    </AuthProvider>
  );
}

export default App;