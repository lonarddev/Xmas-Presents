import { useLocation } from "react-router-dom";
import "./Footer.css";

export default function Footer() {

  // Obter o endereço da página atual
  const location = useLocation();

  // Verificar se estamos numa página de prendas
  const isChristmasPage =
    location.pathname === "/gifts" ||
    location.pathname.startsWith("/gifts/");

  return (
    <footer
      className={`site-footer ${
        isChristmasPage ? "site-footer--christmas" : ""
      }`}
    >
      <div className="container site-footer__container">

        <div className="site-footer__brand">
          <h2>ReactLx</h2>
          <p>Software Developer</p>
        </div>

        <p className="site-footer__description">
          Projeto desenvolvido no âmbito da formação React.
        </p>

        <div className="site-footer__bottom">
          <span>© ReactLx</span>
          <span>Desenvolvido com React</span>
        </div>

      </div>
    </footer>
  );
}