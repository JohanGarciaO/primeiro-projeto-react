import "./styles.css";

function Button({ type, value, className }) {
  return (
    <button type={type || "text"} className={`button ${className || ""}`}>
      {value || "Comprar ingresso"}
    </button>
  );
}

export default Button;
