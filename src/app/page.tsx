"use client";

import Cube from "@/components/cube/Cube";
import CubeControls from "@/components/cube/CubeControls";

import { useCubeNavigation } from "@/hooks/useCubeNavigation";

export default function Home() {
  const {
    matrix,
    currentConfig,
    faces,
    rotate,
  } = useCubeNavigation();

  return (
    <main
      className="
        min-h-screen
        overflow-hidden
        bg-[#050509]
        text-white
      "
    >
      <div
        className="
          flex
          min-h-screen
          items-center
          justify-center
          px-6
          py-16
        "
      >

        <div className="relative">

          {/* Cube */}
          <Cube matrix={matrix} />

          {/* D-PAD */}
          <CubeControls onRotate={rotate} />

          {/* Page indicator */}
          <div
            className="
              mt-10
              text-center
            "
          >
            <p
              className="
                font-mono
                text-xs
                tracking-[0.5em]
                text-white/40
              "
            >
              {String(currentConfig.index).padStart(2, "0")}
              {" / "}
              {String(faces.length).padStart(2, "0")}
            </p>

            <p
              className="
                mt-2
                text-sm
                font-medium
                tracking-[0.5em]
                text-indigo-400
              "
            >
              {currentConfig.label}
            </p>
          </div>

        </div>

      </div>
    </main>
  );
}