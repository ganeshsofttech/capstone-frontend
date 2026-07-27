import "../css/MenuCard.css";
import pizza from "../assets/pizza.jpg";
function MenuCard({ item, onOrder }) {
  return (
    <div className="menu-card">
      {/* {item.image && <img src={item.image} alt={item.name} />} */}
      <img
        // src={pizza}
        // src = {`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/uploads/pizza.jpg`}
        src={`${import.meta.env.VITE_API_URL || "http://localhost:5000"}${item.image}`}
        alt={item.name}
        className="img-fluid w-100"
        style={{
          height: "220px",
          objectFit: "cover",
        }}
      />

      {/* <img src={pizza} width="300px" height="300px" /> */}
      <div className="menu-content">
        <h3>{item.name}</h3>

        <p className="menu-description">{item.description}</p>

        <div className="menu-info">
          {/* <span className="category">{item.category}</span> */}
          <span
            className={`badge ${
              item.category === "Veg" ? "bg-success" : "bg-danger"
            }`}
          >
            {item.category === "Veg" ? "🟢 Veg" : "🔴 Non Veg"}
          </span>
          <span className={item.availability ? "available" : "unavailable"}>
            {item.availability ? "Available" : "Out of Stock"}
          </span>
        </div>

        <div className="menu-footer">
          <h4>₹{item.price}</h4>

          <button disabled={!item.availability} onClick={() => onOrder(item)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default MenuCard;
