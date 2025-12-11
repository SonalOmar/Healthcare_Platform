// api.js
const API_URL = "http://localhost:8000";

export async function uploadPDF(file) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${API_URL}/documents/upload`, {
    method: "POST",
    body: formData,
  });
  return res.json();
}

export async function listDocuments() {
  const res = await fetch(`${API_URL}/documents`);
  return res.json();
}

export function downloadDocument(id) {
  window.open(`${API_URL}/documents/${id}`);
}

export async function deleteDocument(id) {
  await fetch(`${API_URL}/documents/${id}`, { method: "DELETE" });
}
