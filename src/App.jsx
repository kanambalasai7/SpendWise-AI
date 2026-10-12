import "./App.css";
import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import { apiFetch } from "./services/api";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Expense from "./pages/Expenses";
import Splitwise from "./pages/Splitwise";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProtectedRoute from "./components/ProtectedRoute";
import Analytics from "./pages/Analytics";
import Profile from "./pages/Profile";

function App() {
  const [groups, setGroups] = useState([]);
  const location = useLocation();

  const isAuthPage =
    location.pathname === "/login" ||
    location.pathname === "/signup";

  useEffect(() => {
    async function fetchGroups() {
      try {
        const res = await apiFetch("/groups");

        if (!res.ok) {
          throw new Error("Failed to fetch groups");
        }

        const data = await res.json();

        const formattedGroups = data.map((group) => ({
          id: group._id,
          name: group.name,
          members: group.members || [],
          expenses: group.expenses || [],
        }));

        setGroups(formattedGroups);
      } catch (error) {
        console.error("GROUP FETCH ERROR:", error);
      }
    }

    if (!isAuthPage) {
      fetchGroups();
    }
  }, [isAuthPage]);

  return (
    <div className="app">
      {!isAuthPage && <Sidebar />}

      <div className={isAuthPage ? "" : "app-content"}>
        {!isAuthPage && <Navbar />}

        <div className={isAuthPage ? "" : "main"}>
          <Routes>
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Dashboard groups={groups} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/expenses"
              element={
                <ProtectedRoute>
                  <Expense />
                </ProtectedRoute>
              }
            />

            <Route
              path="/groups"
              element={
                <ProtectedRoute>
                  <Splitwise
                    groups={groups}
                    setGroups={setGroups}
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="/analytics"
              element={
                <ProtectedRoute>
                  <Analytics />
                </ProtectedRoute>
              }
            />

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />

            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/signup"
              element={<Signup />}
            />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;