import { Link } from "react-router-dom";
import restaurantImg from "../assets/restaurant.jpg";

export default function LandingPage() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="bg-dark text-white d-flex align-items-center"
        style={{ minHeight: "90vh" }}
      >
        <div className="container text-center">
          <h1 className="display-3 fw-bold mb-4">
            Welcome to Capstone Restaurant
          </h1>
          <p className="lead mb-4">
            Order food, reserve tables, manage orders, and enjoy a seamless
            dining experience.
          </p>

          <div className="d-flex justify-content-center gap-3">
            <Link to="/login" className="btn btn-primary btn-lg">
              Get Started
            </Link>

            <Link to="/register" className="btn btn-outline-light btn-lg">
              Register
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">Our Features</h2>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 shadow border-0">
                <div className="card-body text-center">
                  <h3>🍽️ Smart Menu</h3>
                  <p>
                    Browse delicious dishes with pricing, images, and category
                    filtering.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow border-0">
                <div className="card-body text-center">
                  <h3>🛒 Online Ordering</h3>
                  <p>
                    Add items to cart and place orders with real-time status
                    tracking.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow border-0">
                <div className="card-body text-center">
                  <h3>📅 Reservations</h3>
                  <p>Reserve tables quickly and manage bookings efficiently.</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow border-0">
                <div className="card-body text-center">
                  <h3>⭐ Feedback</h3>
                  <p>Collect customer feedback and improve service quality.</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow border-0">
                <div className="card-body text-center">
                  <h3>📦 Order Management</h3>
                  <p>Track orders from Pending to Delivered with ease.</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow border-0">
                <div className="card-body text-center">
                  <h3>👨‍💼 Admin Dashboard</h3>
                  <p>
                    Manage menus, users, reservations, and orders from one
                    place.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">
     
            <div className="col-md-6">
            <img src={restaurantImg} altname="Restaurant" className="img-fluid rounded shadow"></img>
            </div>
            <div className="col-md-6">
              <h2 className="fw-bold mb-3">About Capstone Restaurant</h2>

              <p className="lead">
                Capstone Restaurant Management System is designed to simplify
                restaurant operations while delivering an outstanding customer
                experience.
              </p>

              <p>
                From ordering food and reservations to menu and user management,
                everything is centralized in one powerful platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-white py-5 text-center">
        <div className="container">
          <h2 className="fw-bold mb-3">Ready to Experience Capstone?</h2>

          <p className="lead mb-4">
            Join now and enjoy smarter restaurant management.
          </p>

          <Link to="/register" className="btn btn-light btn-lg">
            Create Account
          </Link>
        </div>
      </section>
    </>
  );
}
