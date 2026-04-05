import { useActionState } from "react";
import Button from "../../components/button";
import "./styles.css";
import sendMessage from "./http/sendMessage";
import Alert from "../../components/alert";

function Contato() {
  const [state, dispatchAction, isPending] = useActionState(sendMessage, null);

  return (
    <div className="form-container">
      <form action={dispatchAction}>
        <h2>Formulário para contato</h2>
        <input
          type="text"
          className="form-control"
          name="name"
          placeholder="Digite seu nome"
        />
        <input
          type="email"
          className="form-control"
          name="email"
          placeholder="Digite seu e-mail"
        />
        <textarea
          className="form-control"
          name="message"
          rows="3"
          placeholder="Digite sua mensagem"
        ></textarea>
        <Button type="submit" value="Enviar mensagem" />
        <div className="container-result">
          {isPending
            ? "Enviando mensagem..."
            : state?.status && (
                <Alert
                  type={state?.status === 200 ? "success" : "danger"}
                  message={state?.message}
                />
              )}
        </div>
      </form>
    </div>
  );
}

export default Contato;
