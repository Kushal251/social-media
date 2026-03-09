"use client"

import { UserIcon } from "lucide-react";
import Image from "next/image";

export const ReputationBadge = ({ score, size = "lg", imagesrc }) => {
  

  const sizes = {
    sm: "w-10 h-10 ",
    md: "w-13 h-13 ",
    lg: "w-16 h-16",
    xl: "w-20 h-20 "
  , xxl: "w-24 h-24 "
  };

 
 

  return (
    <div className={`relative rounded-full sm:p-[2px] ${sizes[size]}  ${imagesrc ? "": "border border-gray-500"} flex items-center justify-center bg-[#0B0B12]`}>
      <div className=" min-w-11 min-h-11 w-full h-full rounded-full overflow-hidden">
        {imagesrc ? (
          <Image
            src={imagesrc}
            alt="https://res.cloudinary.com/dsb5aq7d2/image/upload/v1773067361/profile_lmv1ym.jpg"
             fill
            className="w-full h-full rounded-full object-cover"
          />

        ) : (
          <div className="w-full h-full flex items-center   justify-center text-zinc-500 text-sm">
            <UserIcon className="w-8 h-8 " />
          </div>
        )}
      </div>
    </div>
  );
};