export default function Card(title, features, oldprice, newprice) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{features}</p>
      <p><del>${oldprice}</del> ${newprice}</p>
    </div>
  );
}
