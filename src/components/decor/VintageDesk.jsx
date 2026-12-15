import { memo } from "react";
import { useState } from "react";
import PressedFlower from "./PressedFlower";
import { getRandomFlower } from "../../assets";

function VintageDesk() {
  const [deskFlowers] = useState(() => {
    return Array.from({ length: 3 }, (_, i) => ({
      src: getRandomFlower(),
      left: `${8 + i * 28}%`,
      bottom: `${8 + i * 10}%`,
      rotate: -18 + i * 14,
      width: 110 + i * 25,
      opacity: 0.55 + i * 0.12,
    }));
  });

  return (
    <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-b from-[#B58A62] to-[#8B6A4E] opacity-20">
      {deskFlowers.map((flower, i) => (
        <PressedFlower
          key={i}
          src={flower.src}
          left={flower.left}
          bottom={flower.bottom}
          width={flower.width}
          rotate={flower.rotate}
          opacity={flower.opacity}
        />
      ))}
    </div>
  );
}

export default memo(VintageDesk);

