import apiClient from "./client";

// Register new user
export const registerUser = async (userData) => {
  const response = await apiClient.post("/register", userData);
  return response.data;
};

// Login user
export const loginUser = async (credentials) => {
  const response = await apiClient.post("/login", credentials);
  return response.data;
};

// Logout user
export const logoutUser = async () => {
  const response = await apiClient.post("/logout"); // optional endpoint
  return response.data;
};
