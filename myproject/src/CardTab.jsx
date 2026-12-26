import Card from "./Card";
import ProductList from "./ProductList";
export default function CardTab() {
  return (
    <>
      <h2>Blockbuster Deals on Computer Accessories | Shop Now</h2>

      <div className="card-tab">
        {ProductList.map((product) => (
          <Card className="card" product={product} key={product.id} />
        ))}
      </div>
    </>
  );
}
