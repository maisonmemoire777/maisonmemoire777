import { memo } from "react";
import DecorBase from "./DecorBase";

function PaperClip(props) {
  return <DecorBase {...props} animation="hoverRotate" />;
}

export default memo(PaperClip);

