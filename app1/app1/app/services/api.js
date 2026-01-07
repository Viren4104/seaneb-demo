// src/services/api.js

export const apiRequest = async (url, options = {}) => {
  // 1. Merge default headers
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  try {
    const response = await fetch(`http://localhost:5000/api/v1${url}`, {
      ...options,
      headers,
    });

    // 2. Parse the response JSON immediately
    const data = await response.json();

    // 3. Check if the server returned an error (like 400 or 500)
    if (!response.ok) {
      console.error("❌ API Error:", data); // This logs the REAL error to your console
      // Return the error data so your component can handle it (e.g. alert(res.message))
      return data; 
    }

    return data;

  } catch (error) {
    console.error("❌ Network Error:", error);
    return { success: false, message: "Network error or Server is down" };
  }
};