import { useParams, Link } from "react-router-dom";
import giftsList from "../data/giftsList";
import "./GiftDetail.css";

export default function GiftDetail() {
  const { id } = useParams();

  // Verificar se os dados são válidos
  const hasValidGifts = Array.isArray(giftsList);

  if (!hasValidGifts) {
    return (
      <div className="gift-detail__message">
        Erro: não foi possível carregar os dados das prendas.
      </div>
    );
  }

  // Procurar a prenda correspondente ao ID
  const selectedGift = giftsList.find((gift) => {
    return gift.id === Number(id);
  });

  // Verificar se a prenda existe
  if (!selectedGift) {
    return (
      <section className="gift-detail">
        <div className="gift-detail__message">
          <h2>Prenda não encontrada</h2>
          <p>Não existe nenhuma prenda com o ID {id}.</p>
          <Link to="/gifts" className="gift-detail__button">
            Voltar às prendas
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="gift-detail">
      <header className="gift-detail__header">
        <p className="gift-detail__eyebrow">Prendas de Natal</p>
        <h1 className="gift-detail__title" aria-label="Detalhes da Prenda">
          <span>D</span>
          <span>e</span>
          <span>t</span>
          <span>a</span>
          <span>l</span>
          <span>h</span>
          <span>e</span>
          <span>s</span>
          {" "} 
          <span>d</span>
          <span>a</span>
          {" "} 
          <span>P</span>
          <span>r</span>
          <span>e</span>
          <span>n</span>
          <span>d</span>
          <span>a</span>
        </h1>
      </header>

      <div className="gift-detail__card">
        <div className="gift-detail__card-header">
          <h2>{selectedGift.product}</h2>
        </div>

        <div className="gift-detail__card-body">
          <div className="gift-detail__field">
            <span>Responsável</span>
            <strong>{selectedGift.responsible}</strong>
          </div>

          <div className="gift-detail__field">
            <span>Destinatário</span>
            <strong>{selectedGift.recipient}</strong>
          </div>

          <div className="gift-detail__field">
            <span>Preço</span>
            <strong>
              {selectedGift.price === null
                ? "Por definir"
                : `${selectedGift.price} €`}
            </strong>
          </div>

          <div className="gift-detail__field">
            <span>Loja</span>
            <strong>{selectedGift.store}</strong>
          </div>

          <div className="gift-detail__description">
            <span>Descrição</span>
            <p>{selectedGift.description}</p>
          </div>

          <Link to="/gifts" className="gift-detail__button">
            Voltar às prendas
          </Link>
        </div>
      </div>
    </section>
  );
}
