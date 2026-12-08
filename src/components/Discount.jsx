import { useState } from "react";
import ButtonComponent from "./buttonComponent";

export default function Discount() {
  const [price, setPrice] = useState(100)


  return (
    <div>
      <p data-testid="price">{price}€</p>
      <ButtonComponent functionForClick={()=>setPrice(75)}>Apply</ButtonComponent>
    </div>
  );
}
