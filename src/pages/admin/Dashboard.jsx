import { Link, Outlet } from "react-router-dom";

export default function Dashboard() {
  return (
    <div>
      <h1>Admin Dashboard</h1>

      <Link to="users">Users</Link>
      <Link to="menu">Menu</Link>
      <Link to="orders">Orders</Link>
      <Link to="reservations">Reservations</Link>
      <Link to="feedback">Feedback</Link>

      <Outlet />
    </div>
  );
}
