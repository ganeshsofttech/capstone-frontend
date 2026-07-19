import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-dark text-white py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h1 className="display-4 fw-bold">
                Welcome to Capstone Restaurant
              </h1>

              <p className="lead">
                Delicious food, quick reservations, and a premium dining
                experience.
              </p>

              <Link to="/menu" className="btn btn-warning btn-lg me-3">
                View Menu
              </Link>

              <Link to="/reservations" className="btn btn-outline-light btn-lg">
                Reserve Table
              </Link>
            </div>

            <div className="col-md-6 text-center">
              {/* https://images.unsplash.com/photo-1517248135467-4c7edcad34c4 */}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2>Why Choose Us?</h2>
          </div>

          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="card text-center shadow border-0 h-100">
                <div className="card-body">
                  <h3>🍔</h3>
                  <h5>Quality Food</h5>
                  <p>
                    Fresh ingredients and delicious meals prepared by expert
                    chefs.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="card text-center shadow border-0 h-100">
                <div className="card-body">
                  <h3>📅</h3>
                  <h5>Easy Reservation</h5>
                  <p>Book your table online with just a few clicks.</p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="card text-center shadow border-0 h-100">
                <div className="card-body">
                  <h3>🚚</h3>
                  <h5>Fast Orders</h5>
                  <p>Order your favorite dishes quickly and easily.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="bg-light py-5">
        <div className="container">
          <h2 className="text-center mb-5">Popular Categories</h2>

          <div className="row">
            <div className="col-md-3 mb-3">
              <div className="card shadow-sm">
                <div className="card-body text-center">
                  🍕
                  <h5 className="mt-2">Pizza</h5>
                </div>
              </div>
            </div>

            <div className="col-md-3 mb-3">
              <div className="card shadow-sm">
                <div className="card-body text-center">
                  🍔
                  <h5 className="mt-2">Burger</h5>
                </div>
              </div>
            </div>

            <div className="col-md-3 mb-3">
              <div className="card shadow-sm">
                <div className="card-body text-center">
                  🍝
                  <h5 className="mt-2">Pasta</h5>
                </div>
              </div>
            </div>

            <div className="col-md-3 mb-3">
              <div className="card shadow-sm">
                <div className="card-body text-center">
                  🍰
                  <h5 className="mt-2">Desserts</h5>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-5 text-center bg-success text-white">
        <div className="container">
          <h2>Ready for a Great Dining Experience?</h2>

          <p className="lead">Explore our menu and reserve your table today.</p>

          <Link to="/menu" className="btn btn-light btn-lg">
            Order Now
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
