import logo from "./assets/A.jpg";
function Card({ title, description, specs }) {
  let spec = specs.map((spec) => <li>{spec}</li>);

  return (
    <div className="card">
      <img src={logo} />
      <h2>{title}</h2>
      <p>{description}</p>
      <ul>{spec}</ul>
    </div>
  );
}

export default Card;
