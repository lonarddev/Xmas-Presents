import { useState } from "react";
import giftsList from "../data/giftsList";
import GiftItem from "../components/gifts/GiftItem";
import "./XmasGifts.css";

export default function XmasGifts() {
  const [giftOwner, setGiftOwner] = useState(null);

  // Verificar se os dados são válidos
  const hasValidGifts = Array.isArray(giftsList);

  // Filtrar as prendas apenas se os dados forem válidos
  const filteredGifts = hasValidGifts
    ? giftsList.filter((gift) => {
        return gift.responsible === giftOwner;
      })
    : [];

  return (
    <section className="xmas-gifts">
      <header className="xmas-gifts__header">
        <p className="xmas-gifts__eyebrow">Época de Natal</p>
        <h1 className="xmas-gifts__title" aria-label="Prendas de Natal">
          <span>P</span>
          <span>r</span>
          <span>e</span>
          <span>n</span>
          <span>d</span>
          <span>a</span>
          <span>s</span>
          {" "}
          <span>d</span>
          <span>e</span>
          {" "}
          <span>N</span>
          <span>a</span>
          <span>t</span>
          <span>a</span>
          <span>l</span>
        </h1>
        <p className="xmas-gifts__intro">
          Consulta as prendas atribuídas a cada responsável.
        </p>
      </header>

      {/* Botões para selecionar o responsável */}
      <div className="xmas-gifts__tabs">
        <button
          type="button"
          className={`xmas-gifts__tab ${giftOwner === "James" ? "is-active" : ""}`}
          aria-pressed={giftOwner === "James"}
          onClick={() => setGiftOwner("James")}
        >
          James
        </button>

        <button
          type="button"
          className={`xmas-gifts__tab ${giftOwner === "Sam" ? "is-active" : ""}`}
          aria-pressed={giftOwner === "Sam"}
          onClick={() => setGiftOwner("Sam")}
        >
          Sam
        </button>

        <button
          type="button"
          className={`xmas-gifts__tab ${giftOwner === "Rose" ? "is-active" : ""}`}
          aria-pressed={giftOwner === "Rose"}
          onClick={() => setGiftOwner("Rose")}
        >
          Rose
        </button>
      </div>

      {/* Mensagem de erro */}
      {!hasValidGifts && (
        <div className="alert alert-danger">
          Erro: não foi possível carregar os dados das prendas.
        </div>
      )}

      {/* Mensagem inicial */}
      {hasValidGifts && giftOwner === null && (
        <p className="xmas-gifts__message">
          Seleciona um responsável para consultar as prendas.
        </p>
      )}

      {/* Mensagem para responsáveis sem prendas */}
      {hasValidGifts && giftOwner !== null && filteredGifts.length === 0 && (
        <p className="xmas-gifts__message">
          Não existem prendas atribuídas a {giftOwner}.
        </p>
      )}

      {/* Apresentar as prendas */}
      {hasValidGifts && giftOwner !== null && filteredGifts.length > 0 && (
        <div className="row g-3">
          {filteredGifts.map((gift) => (
            <div className="col-12 col-md-6" key={gift.id}>
              <GiftItem {...gift} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
