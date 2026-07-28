import { Routes, Route, Navigate, Outlet } from "react-router-dom";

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
import Cart from "../pages/Cart";
import LandingPage from "../pages/LandingPage";
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      {/* <Route path="/" element={<Login />} /> */}
      <Route path="/register" element={<Register />} />
      <Route path="/menu" element={<Menu />} />
      {/* <Route path="/home" element={<Home />} />
      <Route path="/feedback" element={<Feedback />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/menu" element={<Menu />} /> */}
      <Route
        element={
          <ProtectedRoute>
            <Outlet />
          </ProtectedRoute>
        }
      >
        <Route path="/home" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/reservations" element={<Reservations />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/cart" element={<Cart />} />
      </Route>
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

      <Route
        path="/menuManagement"
        element={
          <ProtectedRoute role="Admin">
            <MenuManagement />
          </ProtectedRoute>
        }
      />

      <Route
        path="/ordersManagement"
        element={
          <ProtectedRoute role="Admin">
            <OrderManagement />
          </ProtectedRoute>
        }
      />

      <Route
        path="/reservationsManagement"
        element={
          <ProtectedRoute role="Admin">
            <ReservationManagement />
          </ProtectedRoute>
        }
      />

      <Route
        path="/feedbackManagement"
        element={
          <ProtectedRoute role="Admin">
            <FeedbackManagement />
          </ProtectedRoute>
        }
      />

      <Route
        path="/usersManagement"
        element={
          <ProtectedRoute role="Admin">
            <UserManagement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/adminDashboard"
        element={
          <ProtectedRoute role="Admin">
            <Dashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
