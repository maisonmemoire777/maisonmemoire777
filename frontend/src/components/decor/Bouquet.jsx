import { memo } from "react";
import DecorBase from "./DecorBase";

function Bouquet(props) {
  return <DecorBase {...props} animation="static" />;
}

export default memo(Bouquet);

