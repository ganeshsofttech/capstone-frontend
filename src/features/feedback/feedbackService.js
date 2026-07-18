import API from "../../api/axios";

const getFeedback = async () => {
  const response = await API.get("api/feedback/my-feedback");

  return response.data;
};

const createFeedback = async (data) => {
  const response = await API.post("api/feedback", data);

  return response.data;
};

const deleteFeedback = async (id) => {
  const response = await API.delete(`api/feedback/${id}`);

  return response.data;
};
const updateFeedback = async (id, Data) => {
  const response = await API.put(`api/feedback/${id}`, Data);
  return response.data;
};

export default {
  getFeedback,
  createFeedback,
  deleteFeedback,
  updateFeedback,
};
