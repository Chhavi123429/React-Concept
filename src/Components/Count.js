import React, { useState } from "react";
import Button from "./Button";
import "../index.css";
import Popup from "./Popup";

export default function Count(props) {
  // const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);
  function handle() {
    props.setAdd(props.add + 1);
  }
  function popup() {
    setOpen(true);
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {/* <p>Count:{count}</p> */}
      <Button name="+1" onClick={handle} />
      <Button name="openPopup" onClick={popup} />
      <Popup open={open} setOpen={setOpen} />
    </div>
  );
}
