"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import {
  CubeDirection,
  CubeFace,
  CUBE_FACES,
} from "@/types/cube";

import {
  IDENTITY_MATRIX,
  Matrix3,
  rotateCube,
} from "@/lib/cube/cubeRotations";

export function useCubeNavigation() {
  const [matrix, setMatrix] = useState<Matrix3>(IDENTITY_MATRIX);

  const rotate = useCallback((direction: CubeDirection) => {
    setMatrix((currentMatrix) => {
      return rotateCube(currentMatrix, direction);
    });
  }, []);

  /*
   * Determine which face is currently facing the user.
   *
   * The front face starts with normal:
   * [0, 0, 1]
   */
  const currentFace = useMemo<CubeFace>(() => {
    const x = matrix[2];
    const y = matrix[5];
    const z = matrix[8];

    const absX = Math.abs(x);
    const absY = Math.abs(y);
    const absZ = Math.abs(z);

    if (absZ >= absX && absZ >= absY) {
      return z > 0 ? "home" : "projects";
    }

    if (absX >= absY) {
      return x > 0 ? "about" : "skills";
    }

    return y > 0 ? "experience" : "contact";
  }, [matrix]);

  const currentConfig = useMemo(() => {
    return (
      CUBE_FACES.find((face) => face.id === currentFace) ??
      CUBE_FACES[0]
    );
  }, [currentFace]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        case "ArrowLeft":
          rotate("left");
          break;

        case "ArrowRight":
          rotate("right");
          break;

        case "ArrowUp":
          rotate("up");
          break;

        case "ArrowDown":
          rotate("down");
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [rotate]);

  return {
    matrix,
    currentFace,
    currentConfig,
    faces: CUBE_FACES,
    rotate,
  };
}