import { memo } from "react";
import DecorBase from "./DecorBase";

function CoffeeStain(props) {
  return <DecorBase {...props} animation="fadeIn" />;
}

export default memo(CoffeeStain);

