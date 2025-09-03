import React from "react";
import "../index.css";
import Button from "./Button";

function Popup(props) {
  if (!props.open) {
    return null;
  }
  function close() {
    props.setOpen(false);
  }

  return (
    <div className="popupDiv">
      <div className="modalDiv">
        <p>Hello Popup</p>
        <Button name="Close" onClick={close} />
      </div>
    </div>
  );
}

export default Popup;
