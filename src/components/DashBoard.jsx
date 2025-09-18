import React from "react";
import "./DashBoardStyle.css";

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <h2>Welcome to your Dashboard 🎉</h2>
      <p>You are now logged in successfully.</p>

      <div className="card-container">
        <div className="card">
          <h3>Profile</h3>
          <p>View and update your personal details.</p>
        </div>
        <div className="card">
          <h3>Settings</h3>
          <p>Manage your account preferences.</p>
        </div>
        <div className="card">
          <h3>Notifications</h3>
          <p>Check your latest updates.</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
