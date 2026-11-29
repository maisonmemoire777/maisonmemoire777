import { memo } from "react";
import DecorBase from "./DecorBase";

function Ribbon(props) {
  return <DecorBase {...props} animation="float" />;
}

export default memo(Ribbon);

