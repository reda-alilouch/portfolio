export type CubeDirection = "left" | "right" | "up" | "down";

export type CubeFace =
  | "home"
  | "about"
  | "projects"
  | "skills"
  | "experience"
  | "contact";

export interface CubeFaceConfig {
  id: CubeFace;
  label: string;
  index: number;
}

export const CUBE_FACES: CubeFaceConfig[] = [
  {
    id: "home",
    label: "HOME",
    index: 1,
  },
  {
    id: "about",
    label: "ABOUT",
    index: 2,
  },
  {
    id: "projects",
    label: "PROJECTS",
    index: 3,
  },
  {
    id: "skills",
    label: "SKILLS",
    index: 4,
  },
  {
    id: "experience",
    label: "EXPERIENCE",
    index: 5,
  },
  {
    id: "contact",
    label: "CONTACT",
    index: 6,
  },
];