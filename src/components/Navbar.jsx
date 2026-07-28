import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import logoutIcon from "../assets/logoutIcon.png";
import { useSelector } from "react-redux";
export default function Navbar() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const user = JSON.parse(localStorage.getItem("user"));
  const cartItems = useSelector((state) => state.cart.items);

  useEffect(() => {
    const updateToken = () => {
      setToken(localStorage.getItem("token"));
    };

    window.addEventListener("storage", updateToken);

    return () => {
      window.removeEventListener("storage", updateToken);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark shadow-sm">
      <div className="container">
        <NavLink className="navbar-brand fw-bold" to="/">
          Capstone
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          {token && (
            <>
              <ul className="navbar-nav me-auto">
                <li className="nav-item">
                  <NavLink className="nav-link" to="/home">
                    Home
                  </NavLink>
                </li>

                {user?.role === "Admin" ? (
                  <>
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/menuManagement">
                        Menu Management
                      </NavLink>
                    </li>

                    <li className="nav-item">
                      <NavLink className="nav-link" to="/ordersManagement">
                        Orders
                      </NavLink>
                    </li>

                    <li className="nav-item">
                      <NavLink
                        className="nav-link"
                        to="/reservationsManagement"
                      >
                        Reservations
                      </NavLink>
                    </li>

                    <li className="nav-item">
                      <NavLink className="nav-link" to="/feedbackManagement">
                        Feedback
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/usersManagement">
                        Users
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/adminDashboard">
                        Dashboard
                      </NavLink>
                    </li>
                  </>
                ) : (
                  <>
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/menu">
                        Menu
                      </NavLink>
                    </li>

                    <li className="nav-item">
                      <NavLink className="nav-link" to="/orders">
                        Orders
                      </NavLink>
                    </li>

                    <li className="nav-item">
                      <NavLink className="nav-link" to="/reservations">
                        Reservations
                      </NavLink>
                    </li>

                    <li className="nav-item">
                      <NavLink className="nav-link" to="/feedback">
                        Feedback
                      </NavLink>
                    </li>

                    <li className="nav-item">
                      <NavLink to="/cart" className="nav-link">
                        🛒 Cart ({cartItems.length})
                      </NavLink>
                    </li>
                  </>
                )}
              </ul>

              {/* <div className="ms-auto d-flex align-items-center text-nowrap">
                <span className="text-white me-3">
                  Welcome, <strong>{user?.name}</strong>
                  <span className="badge bg-primary ms-2">{user?.role}</span>
                </span>

                <button
                  className="btn btn-outline-light btn-sm"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div> */}
              <div className="ms-auto dropdown">
                <button
                  className="btn btn-outline-light rounded-circle"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <i className="bi bi-person-circle fs-4"></i>
                </button>

                <ul className="dropdown-menu dropdown-menu-end shadow">
                  <li className="dropdown-header">
                    <strong>{user?.name}</strong>
                  </li>

                  <li>
                    <span className="dropdown-item-text">
                      <strong>Role:</strong> {user?.role}
                    </span>
                  </li>

                  <li>
                    <span className="dropdown-item-text">
                      <strong>Email:</strong> {user?.email}
                    </span>
                  </li>

                  <li>
                    <hr className="dropdown-divider" />
                  </li>

                  <li>
                    <button
                      className="dropdown-item text-danger"
                      onClick={handleLogout}
                    >
                      <i className="bi bi-box-arrow-right me-2"></i>
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            </>
          )}

          {!token && (
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <NavLink className="nav-link" to="/login">
                  Login
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/menu">
                  Menu
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/register">
                  Register
                </NavLink>
              </li>
            </ul>
          )}
        </div>
      </div>
    </nav>
  );
}
