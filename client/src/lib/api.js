import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // this already includes /api
});

export const getPlants = (params = {}) => api.get("/plants", { params });
export const createPlant = (data) => api.post("/plants", data);
export const deletePlant = (id) => api.delete(`/plants/${id}`);

export default api;
