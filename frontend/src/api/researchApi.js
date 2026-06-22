const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

async function handleResponse(response, errorMessage) {
  if (!response.ok) {
    throw new Error(errorMessage);
  }

  return response.json();
}

export async function createResearchTask(topic) {
  try {
    const response = await fetch(`${API_BASE_URL}/research/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        topic: topic,
      }),
    });

    return handleResponse(response, "Failed to create research task");
  } catch (error) {
    console.error("Create task API error:", error);
    throw new Error("Backend is not reachable. Please make sure FastAPI is running.");
  }
}

export async function getResearchTask(taskId) {
  try {
    const response = await fetch(`${API_BASE_URL}/research/ids/${taskId}`);

    return handleResponse(response, "Failed to get research task");
  } catch (error) {
    console.error("Get task API error:", error);
    throw new Error("Backend is not reachable. Please make sure FastAPI is running.");
  }
}

export async function getResearchTasks() {
  try {
    const response = await fetch(`${API_BASE_URL}/research`);

    return handleResponse(response, "Failed to get research tasks");
  } catch (error) {
    console.error("Get tasks API error:", error);
    throw new Error("Backend is not reachable. Please make sure FastAPI is running.");
  }
}