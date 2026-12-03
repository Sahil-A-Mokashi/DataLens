import { API_URL } from "../constants";

export default function useApi({ token }) {
  async function apiRequest(path, options = {}) {
    const headers = {
      ...(options.headers || {}),
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers,
    });

    const contentType = response.headers.get("content-type") || "";

    if (!response.ok) {
      let errorMessage = "Something went wrong";

      if (contentType.includes("application/json")) {
        const data = await response.json();
        errorMessage = data.message || errorMessage;
      } else {
        errorMessage = await response.text();
      }

      throw new Error(errorMessage);
    }

    return response;
  }

  return { apiRequest };
}
