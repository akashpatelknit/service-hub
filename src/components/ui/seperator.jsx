import React from "react";
import { cn } from "../../lib/utils";

const Seperator = ({ className }) => {
  return <div className={cn(className, "self-stretch border-l")}></div>;
};

export default Seperator;
