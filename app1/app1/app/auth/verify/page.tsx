"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, FormEvent, Suspense } from "react";
import { AuthAPI } from "../../services/auth.service"; // Adjust path if needed

// We need a wrapper component to handle useSearchParams safely in Next.js
function VerifyContent() {
  const router = useRouter();
  const params = useSearchParams();
  const email = params.get("email") || ""; 
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleVerify(e: FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      // API Call
      const res = await AuthAPI.verifyOtp({ 
        email: email, 
        otp: code 
      });

      if (res && res.success) {
        alert("✅ Verified! Redirecting to Registration...");
        // Pass the verified email to the register page
        router.push(`/auth/register?email=${encodeURIComponent(email)}`);
      } else {
        alert("❌ Error: " + (res.message || "Invalid OTP"));
      }
    } catch (error) {
      console.error("Verification failed", error);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="h-screen flex items-center justify-center bg-black text-white">
      <form className="bg-white/10 p-8 rounded-xl w-96 backdrop-blur-md border border-white/20" onSubmit={handleVerify}>
        <h2 className="text-2xl mb-2 font-bold text-emerald-400">Verify OTP</h2>
        <p className="text-sm mb-6 text-gray-300">
          Code sent to: <span className="text-white font-mono">{email}</span>
        </p>

        <div className="mb-4">
          <input
            type="text"
            className="w-full p-3 rounded bg-black/50 border border-gray-600 text-white focus:outline-none focus:border-emerald-500 text-center tracking-widest text-xl"
            placeholder="• • • • • •"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            maxLength={6}
          />
        </div>

        <button 
          disabled={loading}
          className={`w-full font-bold py-3 rounded transition ${
            loading ? "bg-gray-600 cursor-not-allowed" : "bg-emerald-500 hover:bg-emerald-600"
          }`}
        >
          {loading ? "Verifying..." : "Verify Code"}
        </button>
      </form>
    </div>
  );
}

// Main Page Component
export default function VerifyPage() {
  return (
    <Suspense fallback={<div className="text-white text-center mt-10">Loading...</div>}>
      <VerifyContent />
    </Suspense>
  );
}