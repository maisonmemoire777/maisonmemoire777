import { memo } from "react";
import { Flower } from "lucide-react";

function RoseDecoration() {
  return (
    <Flower
      className="
        absolute
        right-10
        bottom-16
        text-[#B35C5C]
        opacity-20
      "
      size={70}
    />
  );
}

export default memo(RoseDecoration);

