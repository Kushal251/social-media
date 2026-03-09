"use client"

import { UserIcon } from "lucide-react";

export const ReputationBadge = ({ score, size = "lg", imagesrc }) => {
  

  const sizes = {
    sm: "w-10 h-10 ",
    md: "w-13 h-13 ",
    lg: "w-16 h-16",
    xl: "w-20 h-20 "
  , xxl: "w-24 h-24 "
  };



  return (
    <div className={`relative rounded-full sm:p-[2px] ${sizes[size]} flex items-center justify-center bg-[#0B0B12]`}>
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