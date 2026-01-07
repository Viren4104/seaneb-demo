"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthAPI } from "../../services/auth.service";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    await AuthAPI.sendOtp(email);

    router.push(`/auth/verify?email=${email}`);
  }

  return (
    <div className="h-screen flex items-center justify-center">
      <form onSubmit={handleLogin} className="bg-white/10 p-6 rounded-xl">
        <h2 className="text-xl mb-3">Login with OTP</h2>

        <input
          className="w-full mb-2 p-2 text-red-900 rounded"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="bg-emerald-500 px-3 py-2 rounded w-full">
          Send OTP
        </button>
      </form>
    </div>
  );
}
