"use client";

import { useRouter } from "next/navigation";

export default function WelcomePage() {
  const router = useRouter();

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-black text-white">
      {/* Animated Welcome Text */}
      <h1 className="text-5xl font-bold mb-4 animate-bounce">
        Welcome User 👋
      </h1>
      
      <h2 className="text-3xl text-emerald-400 mb-8 font-light tracking-wide">
        to Seaneb Real Estate
      </h2>

      <p className="text-gray-400 mb-8 max-w-md text-center">
        Your account has been successfully created. You can now explore properties, contact agents, and manage your listings.
      </p>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button 
          onClick={() => router.push("/dashboard")}
          className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-8 rounded-full transition transform hover:scale-105"
        >
          Go to Dashboard
        </button>

        <button 
          onClick={() => router.push("/auth/login")} // Assuming you have a login page
          className="border border-gray-600 hover:border-white text-gray-300 hover:text-white font-bold py-3 px-8 rounded-full transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}