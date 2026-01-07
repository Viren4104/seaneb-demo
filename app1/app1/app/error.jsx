"use client";

export default function Error({ error }) {
  return (
    <div className="h-screen flex items-center justify-center">
      <p>Something went wrong</p>
      <pre>{error?.message}</pre>
    </div>
  );
}
