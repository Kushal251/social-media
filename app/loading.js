export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="flex flex-col items-center gap-6">
        
        {/* Spinner */}
        <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />

        {/* Text */}
        <p className="text-purple-400 text-sm tracking-wide animate-pulse">
          Loading your vibe...
        </p>

      </div>
    </div>
  );
}