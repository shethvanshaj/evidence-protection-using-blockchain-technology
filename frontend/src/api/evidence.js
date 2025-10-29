import client from "./client";

export const uploadEvidence = async (file, uploader, caseId) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("uploader", uploader);
  formData.append("case_id", caseId);

  try {
    const response = await client.post("/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  } catch (error) {
    console.error("Upload failed:", error);
    throw error;
  }
};
