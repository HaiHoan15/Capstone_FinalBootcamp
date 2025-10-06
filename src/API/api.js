import axios from "axios";

const api = axios.create({
  baseURL: "https://elearningnew.cybersoft.edu.vn/api/",
});

api.interceptors.request.use((config) => {

  let authorizationHeader = config.headers?.Authorization;

  if (!authorizationHeader) {
    
    const storedUserRaw = localStorage.getItem("user");
    const storedUser = storedUserRaw ? JSON.parse(storedUserRaw) : null;
    const accessToken = storedUser?.accessToken || localStorage.getItem("accessToken");
    if (accessToken) {
      authorizationHeader = `Bearer ${accessToken}`;
    }
  }

  return {
    ...config,
    headers: {
      ...config.headers,
  
      ...(authorizationHeader ? { Authorization: authorizationHeader } : {}),
      TokenCybersoft:
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJCb290Y2FtcCA4MyIsIkhldEhhblN0cmluZyI6IjIyLzAxLzIwMjYiLCJIZXRIYW5UaW1lIjoiMTc2OTA0MDAwMDAwMCIsIm5iZiI6MTc0MTg4ODgwMCwiZXhwIjoxNzY5MTkxMjAwfQ.kBKKhbMMH6Pqm5TdwA9DOp9z6srHiyc9KnYL_084PPo",
    },
  };
});

export default api;
