"use client";

import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
} from "lucide-react";

import { CubeDirection } from "@/types/cube";

interface CubeControlsProps {
  onRotate: (direction: CubeDirection) => void;
}

export default function CubeControls({
  onRotate,
}: CubeControlsProps) {
  const buttonStyle = `
    flex
    h-14
    w-14
    items-center
    justify-center
    rounded-2xl
    border
    border-indigo-400/20
    bg-[#0B0C18]/90
    text-indigo-300
    shadow-[0_0_30px_rgba(99,102,241,0.08)]
    backdrop-blur-xl
    transition-all
    duration-300
    hover:border-indigo-400/60
    hover:bg-indigo-500/10
    hover:text-white
    hover:shadow-[0_0_30px_rgba(99,102,241,0.25)]
    active:scale-90
  `;

  return (
    <div
      className="
        absolute
        left-[calc(100%+40px)]
        top-1/2
        z-50
        hidden
        -translate-y-1/2
        md:block
      "
    >
      <div
        className="
          relative
          h-[190px]
          w-[190px]
        "
      >

        {/* Glow */}
        <div
          className="
            pointer-events-none
            absolute
            inset-8
            rounded-full
            bg-indigo-600/10
            blur-3xl
          "
        />

        {/* UP */}
        <button
          type="button"
          onClick={() => onRotate("up")}
          aria-label="Rotate up"
          className={`
            ${buttonStyle}
            absolute
            left-1/2
            top-0
            -translate-x-1/2
          `}
        >
          <ChevronUp size={24} />
        </button>

        {/* LEFT */}
        <button
          type="button"
          onClick={() => onRotate("left")}
          aria-label="Rotate left"
          className={`
            ${buttonStyle}
            absolute
            left-0
            top-1/2
            -translate-y-1/2
          `}
        >
          <ChevronLeft size={24} />
        </button>

        {/* RIGHT */}
        <button
          type="button"
          onClick={() => onRotate("right")}
          aria-label="Rotate right"
          className={`
            ${buttonStyle}
            absolute
            right-0
            top-1/2
            -translate-y-1/2
          `}
        >
          <ChevronRight size={24} />
        </button>

        {/* DOWN */}
        <button
          type="button"
          onClick={() => onRotate("down")}
          aria-label="Rotate down"
          className={`
            ${buttonStyle}
            absolute
            bottom-0
            left-1/2
            -translate-x-1/2
          `}
        >
          <ChevronDown size={24} />
        </button>

      </div>
    </div>
  );
}