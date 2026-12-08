import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">
          ReactLx
        </Link>

        <div className="navbar-nav">
          <Link className="nav-link" to="/">
            Home
          </Link>

          <Link className="nav-link" to="/content">
            Conteúdos
          </Link>

          <Link className="nav-link" to="/courses">
            Cursos
          </Link>

          <Link className="nav-link" to="/gifts">
            Prendas de Natal
          </Link>
        </div>
      </div>
    </nav>
  );
}
