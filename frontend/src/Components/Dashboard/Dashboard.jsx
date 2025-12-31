// Components/Dashboard/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState("");

  useEffect(() => {
    const loggedUser = sessionStorage.getItem("user");
    const token = sessionStorage.getItem("token");

    // ✅ Redirect if not logged in
    if (!loggedUser || !token) {
      navigate("/Login", { replace: true });
      return;
    }

    setUser(loggedUser);

    // ✅ Disable back button
    window.history.pushState(null, "", window.location.href);
    window.onpopstate = function () {
      window.history.go(1);
    };

    // ✅ Cleanup on unmount
    return () => {
      window.onpopstate = null;
    };
  }, [navigate]);

  // ✅ Logout function
  const logout = () => {
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("token");
    window.onpopstate = null; // restore back button
    navigate("/Login", { replace: true });
  };

  // ✅ Example: Fetch protected backend data using token
  const fetchDashboardData = async () => {
    const token = sessionStorage.getItem("token");
    try {
      const res = await fetch("/api/dashboard-data", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      console.log("Protected data:", data);
    } catch (error) {
      console.error("Error fetching dashboard data", error);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <h2 className="logo">Dashboard</h2>
        <button className="side-btn">Add Customers</button>
        <button className="side-btn">Add Orders</button>
        <button className="side-btn">View Orders</button>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </aside>

      <main className="main-content">
        <h2>Hello, {user} 👋</h2>
        <div className="cards">
          <div className="card">
            <h3>Total Customers</h3>
            <p>50</p>
          </div>
          <div className="card">
            <h3>Total Orders</h3>
            <p>120</p>
          </div>
          <div className="card">
            <h3>Completed Orders</h3>
            <p>95</p>
          </div>
        </div>
      </main>
    </div>
  );
}
