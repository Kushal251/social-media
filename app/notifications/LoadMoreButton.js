export function LoadMoreButton({ onClick }) {
  return (
    <div className="mt-6">
      <button
        onClick={onClick}
        className="w-full py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 transition border border-zinc-800"
      >
        Show older notifications
      </button>
    </div>
  );
}