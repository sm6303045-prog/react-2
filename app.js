import "./styles.css";
import Card from "./card.js";
export default function App() {
  let product = ["cpu", "leptop", "ups"];
  let product2 = [
    {
      item: "keybord",
      price: "2000",
    },
    {
      item: "computer",
      price: "5000",
    },
    {
      item: "phone",
      price: "1800",
    },
  ];
  return (
    <div className=" App">
      {product2.map((p, i) => {
        return <Card Name={p.item} price={p.price} />;
      })}
    </div>
  );
}
