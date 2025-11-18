import axios from "axios";

const API = axios.create({
  baseURL: "https://lovebook-1.onrender.com",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/login";
    }
    throw err;
  }
);

export const Chapters = {
  list: () => API.get("/chapters"),
  one: (id) => API.get(`/chapters/${id}`),
  create: (d) => API.post("/chapters", d),
  update: (id, d) => API.put(`/chapters/${id}`, d),
  delete: (id) => API.delete(`/chapters/${id}`),
};

export default API;
