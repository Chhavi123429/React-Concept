import { useState } from "react";
import "./App.css";
import Button from "./Components/Button";
import Count from "./Components/Count";
import buttonImage from "./image/button.jpg";
import "./index.css";

function App() {
  const [add, setAdd] = useState(0);
  function clickMe() {
    setAdd(add + 5);
  }
  return (
    <>
      <p>Add:{add}</p>
      <Button name="+5" img={buttonImage} onClick={clickMe} />
      <Count setAdd={setAdd} add={add} />
      {/* state-lifting up or parent-child communication */}
      {/* pass props where we are calling component */}
    </>
  );
}

export default App;
