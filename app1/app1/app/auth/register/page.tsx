"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, FormEvent, useEffect, Suspense } from "react";
import { AuthAPI } from "../../services/auth.service";

function RegisterContent() {
  const router = useRouter();
  const params = useSearchParams();
  const emailFromUrl = params.get("email") || ""; 

  const [formData, setFormData] = useState({
    name: "",
    email: emailFromUrl, 
    password: "",
  });

  // Keep email synced with URL
  useEffect(() => {
    if (emailFromUrl) {
      setFormData(prev => ({ ...prev, email: emailFromUrl }));
    }
  }, [emailFromUrl]);

  async function handleRegister(e: FormEvent) {
    // 🛑 STOP PAGE RELOAD
    e.preventDefault(); 
    console.log("🚀 Register Button Clicked!");

    if (!formData.name || !formData.password || !formData.email) {
      alert("❌ Please fill in all fields.");
      return;
    }

    try {
      // Call Backend
      const res = await AuthAPI.register({
        name: formData.name,
        email: formData.email,
        password: formData.password
      });

      console.log("📡 API Response:", res);

      if (res && res.success) {
        alert("✅ Account Created! Redirecting to Welcome...");
        // REDIRECT TO WELCOME PAGE
        // If you keep the folder inside 'auth'
             router.push("/auth/welcome");
      } else {
        // Show the exact error from backend
        alert("⚠️ Registration Failed: " + (res.message || "Unknown Error"));
      }
    } catch (error) {
      console.error("Crash:", error);
      alert("❌ System Error. Check Console.");
    }
  }

  return (
    <div className="h-screen flex items-center justify-center bg-black text-white">
      <form className="bg-white/10 p-8 rounded-xl w-96 border border-white/20" onSubmit={handleRegister}>
        <h2 className="text-2xl mb-6 font-bold text-blue-400">Final Step</h2>

        {/* Name */}
        <div className="mb-4">
            <label className="block text-sm text-gray-400 mb-1">Your Name</label>
            <input
            className="w-full p-2 rounded bg-gray-800 border border-gray-600 focus:border-blue-500 outline-none"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
        </div>

        {/* Email (Locked) */}
        <div className="mb-4">
            <label className="block text-sm text-gray-400 mb-1">Email (Verified)</label>
            <input
            className="w-full p-2 rounded bg-gray-700 text-gray-300 cursor-not-allowed border border-gray-600"
            value={formData.email}
            readOnly 
            />
        </div>

        {/* Password */}
        <div className="mb-6">
            <label className="block text-sm text-gray-400 mb-1">Create Password</label>
            <input
            type="password"
            className="w-full p-2 rounded bg-gray-800 border border-gray-600 focus:border-blue-500 outline-none"
            placeholder="******"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
        </div>

        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded w-full transition">
          Complete Registration
        </button>
      </form>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RegisterContent />
    </Suspense>
  );
}