import React from "react";
import { Handle, Position } from "reactflow";

export default function TextNode({ data }) {
  return (
    <div
      style={{
        border: "1px solid black",
        borderRadius: "6px",
        padding: "10px",
        background: "white",
        minWidth: "120px",
        textAlign: "center",
      }}
    >
      <Handle type="target" position={Position.Top} style={{ background: "red" }} />
      <div>{data.label}</div>
      <Handle type="source" position={Position.Bottom} style={{ background: "green" }} />
    </div>
  );
}
