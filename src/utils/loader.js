"use client";

export default function Loader() {
  return (
    <div className="flex items-center justify-center h-[50vh] z-50">
      <div className="flex gap-2">
        <span className="w-3 h-3 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
        <span className="w-3 h-3 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
        <span className="w-3 h-3 bg-purple-500 rounded-full animate-bounce" />
      </div>
    </div>
  );
}