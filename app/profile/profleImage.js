"use client"


import { UserIcon } from "lucide-react";

export const ReputationRing = ({ score, size = "lg", imagesrc,className }) => {
  const getColor = () => {
    if (score > 80) return "border-green-500 shadow-[0_0_10px_rgba(34,197,94,0.3)]";
    if (score > 40) return "border-yellow-500 shadow-[0_0_10px_rgba(250,204,21,0.3)]";
    return "border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.3)]";
  };

  const sizes = {
    sm: "w-11 h-11 border-[1.5px]",
    md: "w-13 h-13 border-2",
    lg: "w-16 h-16 border-2",
    xl: "max-w-20 max-h-20 border-2",
    xxl: "max-w-24 max-h-24 border-2"
  };



  return (
    <div className={`relative rounded-full sm:p-[3px] ${getColor()} ${sizes[size]} flex items-center hover:p-0 justify-center bg-[#0B0B12] transition-all duration-300 ${className}`}>
      <div className="w-full h-full rounded-full overflow-hidden">
        {imagesrc ? (
          <img
            src={imagesrc}
            alt="Profile"
           
            className="w-full h-full rounded-full object-cover"
          />


        ) : (
          <div className="w-full h-full flex items-center justify-center text-zinc-500 text-sm">
            <UserIcon className="w-6 h-6" />
          </div>
        )}
       
      </div>
    </div>
  );
};