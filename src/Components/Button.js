import "../index.css";
export default function Button(props) {
  return (
    <div>
      <button
        style={{ width: "max-content" }}
        className={props.img ? "ButtonCss" : "BtnCss"}
        onClick={props.onClick}
      >
        {props.name}
        <img src={props.img} className={props.img && "ButtonImg"} />
      </button>
    </div>
  );
}
