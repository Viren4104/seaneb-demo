import { apiRequest } from "./api";

export const AuthAPI = {
  register: (data) =>
    apiRequest("/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json", // <--- THIS WAS MISSING
      },
      body: JSON.stringify(data),
    }),

  sendOtp: (email) =>
    apiRequest("/auth/send-otp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json", // <--- THIS WAS MISSING
      },
      body: JSON.stringify({ email }),
    }),

  verifyOtp: (data) =>
    apiRequest("/auth/verify-otp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json", // <--- THIS WAS MISSING
      },
      body: JSON.stringify(data),
    }),
};