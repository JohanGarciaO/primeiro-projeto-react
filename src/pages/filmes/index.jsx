import { useState, useTransition } from "react";
import "./styles.css";
import movie1 from "../../assets/movies/1.jpg";
import movie2 from "../../assets/movies/2.jpg";
import movie3 from "../../assets/movies/3.jpg";
import movie4 from "../../assets/movies/4.jpg";
import movie5 from "../../assets/movies/5.jpg";
import movie6 from "../../assets/movies/6.jpg";
import movie7 from "../../assets/movies/7.jpg";
import movie8 from "../../assets/movies/8.jpg";
import movie9 from "../../assets/movies/9.jpg";
import movie9hs from "../../assets/movies/9-hobbs-shaw.jpg";
import movie10 from "../../assets/movies/10.jpg";

const movies = [
  {
    name: "The Fast and the Furious (2001)",
    src: movie1,
  },
  {
    name: "2 Fast 2 Furious (2003)",
    src: movie2,
  },
  {
    name: "The Fast and the Furious: Tokyo Drift (2006)",
    src: movie3,
  },
  {
    name: "Fast & Furious (2009)",
    src: movie4,
  },
  {
    name: "Fast Five (2011)",
    src: movie5,
  },
  {
    name: "Fast & Furious 6 (2013)",
    src: movie6,
  },
  {
    name: "Furious 7 (2015)",
    src: movie7,
  },
  {
    name: "The Fate of the Furious (2017)",
    src: movie8,
  },
  {
    name: "Fast & Furious Presents: Hobbs & Shaw (2019)",
    src: movie9hs,
  },
  {
    name: "F9 (2021)",
    src: movie9,
  },
  {
    name: "Fast X (2023)",
    src: movie10,
  },
];

export const searchMovie = (value) => {
  return movies.filter((m) =>
    m.name.toLocaleLowerCase().includes(value.toLocaleLowerCase()),
  );
};

function Filmes() {
  const [search, setSearch] = useState("");
  const [isPending, startTransition] = useTransition();

  const filteredMovies = searchMovie(search);

  const handleSearch = (event) => {
    startTransition(() => {
      setSearch(event.target.value);
    });
  };

  return (
    <div className="container-movies">
      <div className="content">
        <div className="header">
          <h2>Conheça os filmes da franquia</h2>
          <div className="form-container">
            <input
              type="text"
              onKeyUp={handleSearch}
              className="form-control"
              placeholder="Pesquise seu filme favorito"
            />
          </div>
        </div>
        <div className="movies">
          {isPending ? (
            "Buscando..."
          ) : (
            <div className="grid-photos">
              {filteredMovies.map((m, i) => (
                <img key={i} src={m.src} alt={m.name} draggable={false} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Filmes;
