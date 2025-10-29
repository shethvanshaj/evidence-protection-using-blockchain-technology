import apiClient from "./client";

// Get all records
export const getRecords = async () => {
  const response = await apiClient.get("/records");
  return response.data;
};

// Add a new record
export const addRecord = async (recordData) => {
  const response = await apiClient.post("/records", recordData);
  return response.data;
};
