import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  timeout: 5000
});

export function getTasks(filters) {
  return api.get("/tasks", { params: filters });
}

export function getTask(taskId) {
  return api.get(`/tasks/${taskId}`);
}

export function updateTaskStatus(taskId, status) {
  return api.patch(`/tasks/${taskId}/status`, { status });
}

export function getStats() {
  return api.get("/stats");
}

export function getPreferences() {
  return api.get("/preferences");
}

export function savePreferences(payload) {
  return api.patch("/preferences", payload);
}
