import "./styles.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="content">
        <span>&copy; {year} Copyright - Todos os direitos reservados</span>
        <span>
          Desenvolvido por <b>Johan Garcia</b>
        </span>
      </div>
    </footer>
  );
}

export default Footer;
