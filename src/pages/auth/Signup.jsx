import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [passMatch, setPassMatch] = useState(true);
  const navigate = useNavigate();

  async function registUser(event) {
    event.preventDefault();

    //recebemos os dados do form
    const formData = new FormData(event.target);

    //fazemos as validações de frontend
    if (formData.get("password") !== formData.get("passwordConfirmation")) {
      setPassMatch(false);
      return;
    }

    //enviamos para a api para registar no servidor
    //criar o objecto
    const user = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
      termsAndConditions: true,
      role: "student",
    };

    //pedido à api
    try {
      const response = await fetch("http://localhost:3000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });

      if (!response.ok) {
        throw new Error("Falha no registo");
      }

      navigate("/", { state: { message: "User adicionado com sucesso!" } });
    } catch (error) {
      console.error(error.message);
      // opcional: mostrar erro ao utilizador com um useState
    }
  }

  return (
    <div>
      <h6>Registo de Users</h6>
      <form onSubmit={registUser}>
        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label">
            Nome
          </label>
          <input
            name="name"
            type="text"
            className="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
          />
          <label htmlFor="exampleInputEmail1" className="form-label">
            Email address
          </label>
          <input
            name="email"
            type="email"
            className="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputPassword1" className="form-label">
            Password
          </label>
          <input
            name="password"
            type="password"
            className="form-control"
            id="exampleInputPassword1"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputPassword" className="form-label">
            Confirme a pass:
          </label>
          <input
            name="passwordConfirmation"
            type="password"
            className="form-control"
            id="exampleInputPassword"
          />
        </div>
        {!passMatch && (
          <p className="text-danger text-start">
            Atenção que as passwords não coincidem
          </p>
        )}
        <div className="mb-3 form-check">
          <input
            required
            type="checkbox"
            className="form-check-input"
            id="exampleCheck1"
          />
          <label className="form-check-label" htmlFor="exampleCheck1">
            Aceito os termos e condições
          </label>
        </div>
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
}
