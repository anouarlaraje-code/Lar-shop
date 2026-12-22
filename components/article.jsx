import { useDispatch } from "react-redux";
import { pan, incrementer,ppn } from "../src/redux/slice";
import { useState } from "react";

export default function Article({ objet }) {
  const dis = useDispatch();
  const [quantite, setquantite] = useState(0);

  function ajouter() {
    dis(pan(objet));
    dis(incrementer());
    setquantite(quantite + 1);
    dis(ppn(quantite));
  }

  return (
    <article >
      <img src={objet.image} alt={objet.name} width="200" />
      <h3>{objet.name}</h3>
      <p>{objet.cat} - {objet.type}</p>
      <p>{objet.description}</p>
      <p>{objet.price} DH</p>
      <p>quantité : <span style={{ color: "teal" }}>{quantite}</span></p>
      <button onClick={ajouter} style={{ backgroundColor: "green" }}>
        Ajouter
      </button>
    </article>
  );
}