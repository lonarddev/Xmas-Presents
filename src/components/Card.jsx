export default function Card(props) {
  return (
    <div id="social">
      <svg className="icon" role="presentation" aria-hidden="true">
        <use href="/icons.svg#social-icon"></use>
      </svg>
      <p>
        {props.firstName} {props.lastName}
      </p>
      <p>{props.title}</p>
      <p>{props.age}</p>
    </div>
  );
}