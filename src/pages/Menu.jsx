import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { getMenus } from "../features/menu/menuSlice";
import MenuCard from "../components/MenuCard";
import { placeOrder } from "../features/orders/orderSlice";
function Menu() {
  const dispatch = useDispatch();

  const { menus, loading } = useSelector((state) => state.menu);

  useEffect(() => {
    dispatch(getMenus());
  }, [dispatch]);

  const handleOrder = (item) => {
    console.log("Order Item:", item);
    try {
      const orderData = {
        items: [
          {
            menuId: item._id,
            quantity: 1,
          }
        ],
      };
      const result = dispatch(placeOrder(orderData)).unwrap();

      console.log("Order Created", result);

      alert("Order placed successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to place order");
    }
  };

  return (
    <div className="menu-page">
      <h1>Restaurant Menu</h1>

      {loading ? (
        <h3>Loading Menu...</h3>
      ) : (
        <div className="menu-grid">
          {menus.length > 0 ? (
            menus.map((item) => (
              <MenuCard key={item._id} item={item} onOrder={handleOrder} />
            ))
          ) : (
            <h3>No Menu Items Found</h3>
          )}
        </div>
      )}
    </div>
  );
}

export default Menu;
