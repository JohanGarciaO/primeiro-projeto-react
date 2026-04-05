import "./styles.css";
import profileDefault from "../../assets/comments/profile.png";

function Comment({ profile, name, timeAgo, message }) {
  return (
    <div className="comment">
      <div className="content-comment">
        <div className="profile-image">
          <img src={profile || profileDefault} />
        </div>
        <div className="body-comment">
          <span>
            {name || "Johan Garcia de Oliveira"}{" "}
            <span className="text-muted">({timeAgo || "x anos atrás"})</span>
          </span>
          <p>{message || "Messagem"}</p>
        </div>
      </div>
    </div>
  );
}

export default Comment;
