import { UserIcon } from "lucide-react";
import { motion } from "framer-motion";

export const ReputationRing = ({ score, imagesrc }) => {
  const getColors = () => {
    if (score > 80) return { border: "border-green-500", glow: "shadow-[0_0_20px_rgba(34,197,94,0.4)]", text: "text-green-500", label: "Trusted" };
    if (score > 40) return { border: "border-yellow-500", glow: "shadow-[0_0_20px_rgba(250,204,21,0.4)]", text: "text-yellow-500", label: "Neutral" };
    return { border: "border-red-500", glow: "shadow-[0_0_20px_rgba(239,68,68,0.4)]", text: "text-red-500", label: "Controversial" };
  };

  const colors = getColors();
 
  return (
    <div className="relative group max-w-30 max-sm:mx-2 max-sm:mt-2  ">
      <motion.div
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className={`absolute -inset-1 rounded-full  opacity-30`}
      />
      <div
        className={`relative rounded-full p-1 w-20 h-20 sm:w-30 sm:h-30 bg-[#0B0B12] ${colors.border} border-2 ${colors.glow} overflow-hidden`}

      >
        {imagesrc ? (
          <img
            src={imagesrc}
            alt="Profile"
            className="w-full h-full rounded-full object-cover"
          />
        ) : (
          <div className="w-full h-full p-5 flex items-center justify-center text-zinc-500 text-sm">
            <UserIcon className="w-full h-full" />
          </div>
        )}

      </div>
      {/* <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#0B0B12] border border-white/10 text-[10px] font-bold ${colors.text} whitespace-nowrap z-10 shadow-lg`}>
        {colors.label}
      </div> */}
    </div>
  );
};