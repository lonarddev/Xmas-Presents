export default function ShoppingItem({ qt, product }) {
  return (
    <div className="c-card m-2 p-3 rounded d-flex flex-column align-items-center text-center h-100">
      <h5 className="fw-bold">{qt}</h5>
      <h6>{product}</h6>
    </div>
  );
}
