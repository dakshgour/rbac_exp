import api from "./axiosClient";

export const login = (username, password) =>
  api.post("/auth/login", { username, password }).then((res) => res.data);

export const refresh = () => api.post("/auth/refresh").then((res) => res.data);

export const logout = () => api.post("/auth/logout").then((res) => res.data);

export const fetchMe = () => api.get("/auth/me").then((res) => res.data);
