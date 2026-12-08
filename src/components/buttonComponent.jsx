

export default function ButtonComponent({
  children,
  functionForClick,
  isActive,
}) {
  return (
    <button
      onClick={functionForClick}
      className={`btn btn-primary ${isActive && "active-btn"}`}
    >
      {children}
    </button>
  );
}
