import { memo } from "react";
import DecorBase from "./DecorBase";

function WaxSeal(props) {
  return <DecorBase {...props} animation="pop" />;
}

export default memo(WaxSeal);

