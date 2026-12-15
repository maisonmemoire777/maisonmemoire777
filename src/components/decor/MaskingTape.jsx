import { memo } from "react";
import DecorBase from "./DecorBase";

function MaskingTape(props) {
  return <DecorBase {...props} animation="static" />;
}

export default memo(MaskingTape);

