import API from "../../api/axios";

const register = async (userData) => {
  const response = await API.post("/auth/register", userData);

  return response.data;
};

const login = async (userData) => {
  const response = await API.post("/auth/login", userData);

  localStorage.setItem("token", response.data.token);

  localStorage.setItem("role", response.data.role);

  return response.data;
};

export default {
  register,
  login,
};
