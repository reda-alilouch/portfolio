export type Matrix3 = [
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
];

export const IDENTITY_MATRIX: Matrix3 = [
  1, 0, 0,
  0, 1, 0,
  0, 0, 1,
];

function multiplyMatrices(a: Matrix3, b: Matrix3): Matrix3 {
  return [
    a[0] * b[0] + a[1] * b[3] + a[2] * b[6],
    a[0] * b[1] + a[1] * b[4] + a[2] * b[7],
    a[0] * b[2] + a[1] * b[5] + a[2] * b[8],

    a[3] * b[0] + a[4] * b[3] + a[5] * b[6],
    a[3] * b[1] + a[4] * b[4] + a[5] * b[7],
    a[3] * b[2] + a[4] * b[5] + a[5] * b[8],

    a[6] * b[0] + a[7] * b[3] + a[8] * b[6],
    a[6] * b[1] + a[7] * b[4] + a[8] * b[7],
    a[6] * b[2] + a[7] * b[5] + a[8] * b[8],
  ];
}

function rotationX(degrees: number): Matrix3 {
  const radians = (degrees * Math.PI) / 180;

  const c = Math.cos(radians);
  const s = Math.sin(radians);

  return [
    1, 0, 0,
    0, c, -s,
    0, s, c,
  ];
}

function rotationY(degrees: number): Matrix3 {
  const radians = (degrees * Math.PI) / 180;

  const c = Math.cos(radians);
  const s = Math.sin(radians);

  return [
    c, 0, s,
    0, 1, 0,
    -s, 0, c,
  ];
}

export function rotateCube(
  current: Matrix3,
  direction: "left" | "right" | "up" | "down",
): Matrix3 {
  let rotation: Matrix3;

  switch (direction) {
    case "left":
      rotation = rotationY(-90);
      break;

    case "right":
      rotation = rotationY(90);
      break;

    case "up":
      rotation = rotationX(-90);
      break;

    case "down":
      rotation = rotationX(90);
      break;
  }

  return multiplyMatrices(rotation, current);
}

export function matrixToCss(matrix: Matrix3): string {
  const [
    m00, m01, m02,
    m10, m11, m12,
    m20, m21, m22,
  ] = matrix;

  return `
    matrix3d(
      ${m00}, ${m10}, ${m20}, 0,
      ${m01}, ${m11}, ${m21}, 0,
      ${m02}, ${m12}, ${m22}, 0,
      0, 0, 0, 1
    )
  `.replace(/\s+/g, " ");
}