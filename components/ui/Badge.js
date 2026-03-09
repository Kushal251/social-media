export default function Badge({ children, color = "purple" }) {

  const colors = {
    purple: "bg-purple-500/10 text-purple-300 border-purple-500/30",
    blue: "bg-blue-500/10 text-blue-300 border-blue-500/30",
    emerald: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
  }

  return (
    <span
      className={`
        px-2.5 py-0.5
        text-xs
        rounded-md

        border
        backdrop-blur-sm
        font-bold
        text-center
        ${colors[color]}\
      `}
    >
      {children}
    </span>
  )
}