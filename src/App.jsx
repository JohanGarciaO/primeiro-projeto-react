import "./App.css";
import Footer from "./components/footer";
import Header from "./components/header";
import Comentarios from "./pages/comentarios";
import Contato from "./pages/contato";
import Filmes from "./pages/filmes";
import Fotos from "./pages/fotos";
import Home from "./pages/home";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/filmes" element={<Filmes />} />
        <Route path="/fotos" element={<Fotos />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="/comentarios" element={<Comentarios />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
