import { Link } from "react-router-dom";
import "./Homepage.css";

export default function Homepage() {
  return (
    <section className="homepage">
      <h1 className="homepage__title">As minhas funcionalidades</h1>

      <nav className="homepage__links">
        <Link to="/content">Conteúdos</Link>
        <Link to="/courses">Cursos</Link>
        <Link to="/gifts">Prendas de Natal</Link>
      </nav>
    </section>
  );
}