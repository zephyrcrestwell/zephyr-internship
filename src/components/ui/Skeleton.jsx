import React from "react";
import "./Skeleton.css";

const Skeleton = ({ marginLeft, marginTop, width = "100%" , height = "100%", borderRadius = "8px",}) => {
  return (
    <div
      className="skeleton"
      style={{
        width,
        height,
        borderRadius,
        marginLeft,
        marginTop,
      }}
    ></div>
  );
};

export default Skeleton;
