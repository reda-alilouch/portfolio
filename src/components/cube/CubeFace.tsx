"use client";

import { ReactNode } from "react";

interface CubeFaceProps {
  children: ReactNode;
  className?: string;
  transform: string;
}

export default function CubeFace({
  children,
  className = "",
  transform,
}: CubeFaceProps) {
  return (
    <div
      className={`
        absolute
        inset-0
        overflow-auto
        border
        border-indigo-500/20
        bg-[#080912]
        text-white
        [backface-visibility:hidden]
        ${className}
      `}
      style={{
        transform,
      }}
    >
      <div className="h-full w-full overflow-y-auto overflow-x-hidden">
        {children}
      </div>
    </div>
  );
}