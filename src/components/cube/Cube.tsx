"use client";

import { motion } from "framer-motion";

import {
  matrixToCss,
  Matrix3,
} from "@/lib/cube/cubeRotations";

import CubeFace from "./CubeFace";
import HomeFace from "@/components/faces/HomeFace";

interface CubeProps {
  matrix: Matrix3;
}

export default function Cube({ matrix }: CubeProps) {
  const transform = matrixToCss(matrix);

  return (
    <div
      className="
        relative
        flex
        items-center
        justify-center
        [perspective:1800px]
      "
      style={
        {
          "--cube-size": "min(72vw, 760px)",
        } as React.CSSProperties
      }
    >
      <motion.div
        className="
          relative
          h-[var(--cube-size)]
          w-[var(--cube-size)]
          [transform-style:preserve-3d]
        "
        animate={{
          transform,
        }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
      >

        {/* FRONT */}
        <CubeFace
          transform="translateZ(calc(var(--cube-size) / 2))"
        >
          <HomeFace />
        </CubeFace>

        {/* BACK */}
        <CubeFace
          transform="
            rotateY(180deg)
            translateZ(calc(var(--cube-size) / 2))
          "
        >
          <div>PROJECTS</div>
        </CubeFace>

        {/* RIGHT */}
        <CubeFace
          transform="
            rotateY(90deg)
            translateZ(calc(var(--cube-size) / 2))
          "
        >
          <div>ABOUT</div>
        </CubeFace>

        {/* LEFT */}
        <CubeFace
          transform="
            rotateY(-90deg)
            translateZ(calc(var(--cube-size) / 2))
          "
        >
          <div>SKILLS</div>
        </CubeFace>

        {/* TOP */}
        <CubeFace
          transform="
            rotateX(90deg)
            translateZ(calc(var(--cube-size) / 2))
          "
        >
          <div>EXPERIENCE</div>
        </CubeFace>

        {/* BOTTOM */}
        <CubeFace
          transform="
            rotateX(-90deg)
            translateZ(calc(var(--cube-size) / 2))
          "
        >
          <div>CONTACT</div>
        </CubeFace>

      </motion.div>
    </div>
  );
}