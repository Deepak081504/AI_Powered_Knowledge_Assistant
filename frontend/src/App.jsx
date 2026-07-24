import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import Dashboard from "./pages/dashboard/Dashboard";
import UploadDocument from "./pages/documents/UploadDocument";
import MyDocuments from "./pages/documents/MyDocuments";
import Chat from "./pages/chat/Chat";
import Analytics from "./pages/analytics/Analytics";
import History from "./pages/history/History";

import MainLayout from "./layouts/MainLayout";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default function App() {
  return (
    <Routes>
      {/* Public Routes */}

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      {/* Protected Routes */}

      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />

        <Route
          path="/documents/upload"
          element={<UploadDocument />}
        />

        <Route path="/documents" element={<MyDocuments />} />

        <Route path="/chat" element={<Chat />} />

        <Route path="/analytics" element={<Analytics />} />

        <Route path="/history" element={<History />} />
      </Route>

      {/* Default Route */}

      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* 404 */}

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}