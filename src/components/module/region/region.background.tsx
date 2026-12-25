"use client";

import { useState } from "react";

type Props = {
  image?: string | null;
};

// [x, width, top]
const BUILDINGS = [
  [0, 24, 95],
  [27, 19, 68],
  [49, 28, 105],
  [80, 17, 52],
  [101, 27, 86],
  [131, 21, 65],
  [154, 30, 98],
  [187, 19, 57],
  [209, 26, 90],
  [238, 30, 75],
] as const;

// [x, y]
const WINDOWS = [
  [8, 103],
  [32, 79],
  [38, 93],
  [85, 62],
  [85, 76],
  [135, 75],
  [141, 89],
  [192, 64],
  [198, 78],
  [244, 84],
] as const;

const DefaultBackground = () => (
  <svg
    viewBox="0 0 268 150"
    preserveAspectRatio="xMidYMax slice"
    aria-hidden
    className="absolute inset-x-0 top-0 h-[150px] w-full bg-primary"
  >
    <circle cx="208" cy="42" r="19" fill="#f9c6c0" />

    {BUILDINGS.map(([x, width, top]) => (
      <rect
        key={x}
        x={x}
        y={top}
        width={width}
        height={150 - top}
        fill="#5c1216"
      />
    ))}

    {WINDOWS.map(([x, y]) => (
      <rect
        key={`${x}-${y}`}
        x={x}
        y={y}
        width="3"
        height="5"
        fill="#e8b48a"
      />
    ))}
  </svg>
);

const RegionCardBackground = ({ image }: Props) => {
  const [failedImage, setFailedImage] = useState<string | null>(null);

  if (!image || image === failedImage) {
    return <DefaultBackground />;
  }

  return (
    <>
      <img
        src={image}
        alt=""
        onError={() => setFailedImage(image)}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/50" />
    </>
  );
};

export default RegionCardBackground;