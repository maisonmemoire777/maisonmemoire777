import { Flower2 } from "lucide-react";

function FlowerDecoration() {
  return (
    <>
      <Flower2
        className="absolute left-12 top-12 text-[#D4A5A5] opacity-30"
        size={55}
      />

      <Flower2
        className="absolute right-16 bottom-20 text-[#D4A5A5] opacity-30 rotate-45"
        size={70}
      />

      <Flower2
        className="absolute left-24 bottom-24 text-[#C6A87D] opacity-20"
        size={40}
      />
    </>
  );
}

export default FlowerDecoration;
