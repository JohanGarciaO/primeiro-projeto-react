import {
  startTransition,
  useOptimistic,
  useRef,
  useState,
  useTransition,
} from "react";
import "./styles.css";
import Button from "../../components/button";
import profile from "../../assets/comments/profile.png";
import profileAlan from "../../assets/comments/alan-ritchson.jpg";
import profileVin from "../../assets/comments/vin-diesel.jpg";
import Comment from "../../components/comment";
import FakeApi from "./http/fakeApi";

function Comentarios() {
  const [comments, setComments] = useState([
    {
      id: crypto.randomUUID(),
      profile: profileAlan,
      name: "Alan Ritchson",
      timeAgo: "2 anos atrás",
      message:
        "Realmente espero que isso não interfira no meu seguro do carro.",
    },
    {
      id: crypto.randomUUID(),
      profile: profileVin,
      name: "Vin Diesel",
      timeAgo: "1 ano atrás",
      message:
        "Há muito tempo eu sonho em trabalhar com Rita Moreno e o fato dela estar aqui, interpretando minha avó, faz minha alma sorrir.",
    },
  ]);
  const [error, setError] = useState("");
  const formComment = useRef();

  const [optimisticState, setOptimistic] = useOptimistic(
    comments,
    (current, newState) => {
      if (newState?.action && newState.action === "revert") {
        return current.filter((comment) => comment.id !== newState.id);
      }

      if (current.some((comment) => comment.id === newState.id)) return current;

      return [...current, { ...newState, pending: true }];
    },
  );

  const submitAction = async (formData) => {
    const message = formData.get("comment");
    if (!message) return;

    formComment.current.reset();

    const comment = {
      id: crypto.randomUUID(),
      profile: profile,
      name: "Johan Garcia",
      timeAgo: "agora mesmo",
      message: message,
    };

    setOptimistic(comment);

    try {
      await FakeApi(comment);
      setComments((comments) => [...comments, comment]);
      setError("");
    } catch (error) {
      setOptimistic({ id: comment.id, action: "revert" });
      setError(error.message);
    }
  };

  return (
    <div className="container-comments">
      <div className="content-comments">
        <h2>Sessão de Comentários</h2>
        <form
          ref={formComment}
          action={submitAction}
          className="form-container"
        >
          <div className="input-comment">
            <div className="profile-image">
              <img src={profile} />
            </div>
            <div className="comment">
              <span>Johan Garcia</span>
              <input
                className="form-control"
                type="text"
                placeholder="Digite o seu comentário"
                name="comment"
                required
              />
              <div className="btn-comment d-none">
                <Button value="Comentar" />
              </div>
            </div>
          </div>
        </form>
        <div className="history-comments">
          {error && (
            <div
              className="alert alert-danger"
              style={{ width: "auto", padding: "8px 18px" }}
            >
              {error}
            </div>
          )}
          {[...optimisticState].reverse().map((comment) => (
            <Comment
              key={comment?.id}
              profile={comment?.profile}
              name={comment?.name}
              timeAgo={
                comment?.pending ? "Enviando comentário..." : comment?.timeAgo
              }
              message={comment?.message}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Comentarios;
