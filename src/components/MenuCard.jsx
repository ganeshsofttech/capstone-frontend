import "../css/MenuCard.css";

function MenuCard({ item, onOrder }) {
  return (
    <div className="menu-card">
      {/* {item.image && <img src={item.image} alt={item.name} />} */}

      <div className="menu-content">
        <h3>{item.name}</h3>

        <p className="menu-description">{item.description}</p>

        <div className="menu-info">
          <span className="category">{item.category}</span>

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
