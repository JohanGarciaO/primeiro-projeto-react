import "./styles.css";
import video from "../../assets/trailer.mp4";
import posterTrailer from "../../assets/poster-trailer.jpg";
import Cards from "../../components/cards";
import Button from "../../components/button";

function Home() {
  return (
    <>
      <div id="banner"></div>

      <div id="trailer-container">
        <div className="content">
          <video controls className="trailer" poster={posterTrailer}>
            <source src={video} />
            Seu navegador não possui suporte a vídeos :(
          </video>
          <div id="sinopse">
            <p className="description">
              Over many missions and against impossible odds, Dom Toretto and
              his family have outsmarted and outdriven every foe in their path.
              Now, they must confront the most lethal opponent they've ever
              faced. Fueled by revenge, a terrifying threat emerges from the
              shadows of the past to shatter Dom's world and destroy everything
              -- and everyone -- he loves.
            </p>
            <Button value="Comprar ingresso" />
          </div>
        </div>
      </div>

      <Cards />
    </>
  );
}

export default Home;
