import API from "../../api/axios";

const placeOrder = async (data) => {
  const response = await API.post("api/orders", data);

  return response.data;
};

const getMyOrders = async () => {
  const response = await API.get("api/orders/my-orders");

  return response.data;
};

const getAllOrders = async () => {
  const response = await API.get("api/orders");

  return response.data;
};

const updateOrderStatus = async (id, status) => {
  const response = await API.patch(`api/orders/${id}/status`, { status });

  return response.data;
};

export default {
  placeOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
};
