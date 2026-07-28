import { useEffect, useState } from "react";
import API from "../../api/axios";
import { useNavigate } from "react-router-dom";
function Dashboard() {
  const [stats, setStats] = useState({});
  const navigate = useNavigate();
  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await API.get("/api/auth/dashBoardStats");

      setStats(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4">Admin Dashboard</h2>

      <div className="row g-4">
        <div className="col-md-3">
          <div
            className="card bg-primary text-white shadow" 
            style={{
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onClick={() => navigate("/usersManagement")}
          >
            <div className="card-body">
              <h5>Total Users</h5>
              <h2>{stats.totalUsers}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div
            className="card bg-success text-white"
            style={{
              cursor: "pointer",
              transition: "0.3s",
            }}
            onClick={() => navigate("/ordersManagement")}
          >
            <div className="card-body">
              <h5>Total Orders</h5>
              <h2>{stats.totalOrders}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div
            className="card bg-warning text-dark"
            style={{
              cursor: "pointer",
              transition: "0.3s",
            }}
            onClick={() => navigate("/reservationsManagement")}
          >
            <div className="card-body">
              <h5>Total Reservations</h5>
              <h2>{stats.totalReservations}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div
            className="card bg-danger text-white"
            style={{
              cursor: "pointer",
              transition: "0.3s",
            }}
            onClick={() => navigate("/feedbackManagement")}
          >
            <div className="card-body">
              <h5>Total Feedbacks</h5>
              <h2>{stats.totalFeedbacks}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div
            className="card bg-dark text-white"
            style={{
              cursor: "pointer",
              transition: "0.3s",
            }}
            onClick={() => navigate("/menuManagement")}
          >
            <div className="card-body">
              <h5>Total Menu</h5>
              <h2>{stats.totalMenus}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-info text-white">
            <div className="card-body">
              <h5>Total Revenue</h5>
              <h2>₹{stats.totalRevenue}</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
