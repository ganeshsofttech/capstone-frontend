import API from "../../api/axios";

const getMenus = async () => {
  const response = await API.get("api/menu");
  return response.data;
};

const createMenu = async (menuData) => {
  const response = await API.post("api/menu", menuData);
  return response.data;
};

const updateMenu = async (id, menuData) => {
  const response = await API.put(`api/menu/${id}`, menuData);
  return response.data;
};

const deleteMenu = async (id) => {
  const response = await API.delete(`api/menu/${id}`);
  return response.data;
};

const menuService = {
  getMenus,
  createMenu,
  updateMenu,
  deleteMenu,
};

export default menuService;
