
import { Link } from "react-router-dom";
import "./GiftItem.css";

export default function GiftItem({ id, product, recipient, price, store }) {
  return (
    <div className="card h-100 gift-card">
      <div className="card-body d-flex flex-column">
        <h5 className="card-title gift-card__title">{product}</h5>

        <p className="gift-card__info">
          <strong>Destinatário:</strong> {recipient}
        </p>

        <p className="gift-card__info">
          <strong>Preço:</strong>{" "}
          {price === null ? "Por definir" : price + " €"}
        </p>

        <p className="gift-card__info">
          <strong>Loja:</strong> {store}
        </p>

        <Link className="btn gift-card__link mt-auto" to={`/gifts/${id}`}>
          Ver detalhes
        </Link>
      </div>
    </div>
  );
}
