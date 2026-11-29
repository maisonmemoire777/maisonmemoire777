import { memo } from "react";
import DecorBase from "./DecorBase";

function Envelope(props) {
  return <DecorBase {...props} animation="float" />;
}

export default memo(Envelope);

