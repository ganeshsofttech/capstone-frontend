import API from "../../api/axios";

const createReservation = async (data) => {
  const response = await API.post("api/reservations", data);

  return response.data;
};

const getMyReservations = async () => {
  const response = await API.get("api/reservations/my");

  return response.data;
};

const getAllReservations = async () => {
  const response = await API.get("api/reservations");

  return response.data;
};

export default {
  createReservation,
  getMyReservations,
  getAllReservations,
};
