import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Menu from "../pages/Menu";

import Orders from "../pages/Orders";
import Reservations from "../pages/Reservations";
import Feedback from "../pages/Feedback";

import Dashboard from "../pages/admin/Dashboard";

import ProtectedRoute from "../components/ProtectedRoute";
import MenuManagement from "../pages/admin/MenuManagement";
import FeedbackManagement from "../pages/admin/FeedbackManagement";
import OrderManagement from "../pages/admin/OrderManagement";
import ReservationManagement from "../pages/admin/ReservationManagement";
import UserManagement from "../pages/admin/UsersManagement";
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/home" element={<Home />} />

      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/menu" element={<Menu />} />

      <Route
        path="/orders"
        element={
          <ProtectedRoute>
            <Orders />
          </ProtectedRoute>
        }
      />

      <Route
        path="/reservations"
        element={
          <ProtectedRoute>
            <Reservations />
          </ProtectedRoute>
        }
      />

      <Route path="/feedback" element={<Feedback />} />
      <Route path="/menuManagement" element={<MenuManagement />} />
      <Route path="/ordersManagement" element={<OrderManagement />} />
      <Route
        path="/reservationsManagement"
        element={<ReservationManagement />}
      />
      <Route path="/feedbackManagement" element={<FeedbackManagement />} />
      <Route path="/usersManagement" element={<UserManagement />} />
      <Route
        path="/admin1"
        element={
          <ProtectedRoute role="Admin">
            <Dashboard />
          </ProtectedRoute>
        }
      >
        <Route path="users" element={<Reservations />} />

        <Route path="menu" element={<Reservations />} />

        <Route path="orders" element={<Reservations />} />

        <Route path="reservations" element={<Reservations />} />

        <Route path="feedback" element={<Reservations />} />
      </Route>
    </Routes>
  );
}
