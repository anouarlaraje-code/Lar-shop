import { useDispatch, useSelector } from "react-redux";
import { pan } from "../src/redux/slice";

export default function Article({ objet }) {
  const dis = useDispatch();
const panier=useSelector(e=>e.slide.panier);
  const p=panier.find(e=>e.id==objet.id)?.quantite?? 0;

  function ajouter() {
    dis(pan(objet));
    
    
  };
  return (
    <article >
      <img src={objet.image} alt={objet.name} width="200" />
      <h3>{objet.name}</h3>
      <p>{objet.cat} - {objet.type}</p>
      <p>{objet.description}</p>
      <p>{objet.price} DH</p>
      <p>quantité : <span style={{ color: "teal" }}>{p}</span></p>
      <button onClick={ajouter} style={{ backgroundColor: "green" }}>
        Ajouter
      </button>
    </article>
  );
}