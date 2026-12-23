import { useState, useEffect } from "react";

export default function CreatePlace() {
  const [availableImages, setAvailableImages] = useState([]);

  // Consultar as imagens disponíveis
  useEffect(() => {
    fetch("http://localhost:3000/available-images")
      .then((response) => {
        return response.json();
      })
      .then((resData) => {
        setAvailableImages(resData.images || []);
      });
  }, []);

  // Registar um novo lugar
  async function handleSubmit(event) {
    event.preventDefault();

    // Receber os dados do formulário
    const formData = new FormData(event.target);

    // Criar o objeto
    const newPlace = {
      title: formData.get("title"),
      image: {
        src: formData.get("imageSrc"),
        alt: formData.get("imageAlt"),
      },
    };

    // Enviar os dados para a API
    try {
      const response = await fetch("http://localhost:3000/create-place", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newPlace),
      });

      if (!response.ok) {
        throw new Error("Falha no registo do lugar.");
      }

      console.log("Lugar registado com sucesso!");

      // Limpar o formulário
      event.target.reset();
    } catch (error) {
      console.error(error.message);
    }
  }

  return (
    <div className="container mt-4">
      <h2>Registar novo lugar</h2>

      <form onSubmit={handleSubmit}>
        {/* Nome do lugar */}
        <div className="mb-3">
          <label className="form-label">Nome do lugar</label>

          <input type="text" name="title" className="form-control" required />
        </div>

        {/* Selecionar imagem existente */}
        <div className="mb-3">
          <label className="form-label">Imagem do lugar</label>

          <select name="imageSrc" className="form-select" required>
            <option value="">Selecionar imagem</option>

            {availableImages.map((image) => (
              <option key={image} value={image}>
                {image}
              </option>
            ))}
          </select>
        </div>

        {/* Descrição da imagem */}
        <div className="mb-3">
          <label className="form-label">Descrição da imagem</label>

          <input
            type="text"
            name="imageAlt"
            className="form-control"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Registar lugar
        </button>
      </form>
    </div>
  );
}
