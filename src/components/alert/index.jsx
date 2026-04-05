import "./styles.css";

export default function Alert({ type, message }) {
  return <span className={`alert alert-${type}`}>{message || "Alerta"}</span>;
}
