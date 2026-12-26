export default function Card({ product }) {
  return (
    <div className="card">
      {console.log(product.title)}
      <h3>{product.title}</h3>
      <p className="features">
        <ul>
          {product.features.map((feature) => (
            <li>{feature}</li>
          ))}
        </ul>
      </p>
      <p className="price">
        <del>${product.oldprice}</del> ${product.newprice}
      </p>
    </div>
  );
}
