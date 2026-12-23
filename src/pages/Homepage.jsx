import { Link, useLocation } from "react-router-dom";
import "./Homepage.css";
import { useAuth } from "../contexts/AuthContext";

export default function Homepage() {
  const location = useLocation();
  const message = location.state?.message;
  const { logout, user } = useAuth();

  return (
    <>
      {" "}
      {message && <div>{message}</div>}{" "}
      <div>
        <h6>As minhas funcionalidades</h6> <br />
        <Link to="/courses">Cursos</Link> <br />
        {!user ? (
          <div>
            <Link to="/login">Login</Link> <br />
          </div>
        ) : (
          <div>
            <button onClick={logout}>Logout</button>
            {user.role == "student" && (
              <div>
                <Link to="/content">Conteúdo</Link> <br />
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
