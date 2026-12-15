import { memo } from "react";
import DecorBase from "./DecorBase";

function PressedFlower(props) {
  return <DecorBase {...props} animation="sway" />;
}

export default memo(PressedFlower);

