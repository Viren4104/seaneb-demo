"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">Seaneb Real Estate</h1>

      <button
        className="bg-emerald-500 px-4 py-2 rounded"
        onClick={() => router.push("auth/login")}
      >
        Login
      </button>

      <button
        className="border px-4 py-2 rounded"
        onClick={() => router.push("auth/register")}
      >
        Register
      </button>
    </div>
  );
}
