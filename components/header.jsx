import { useDispatch, useSelector } from "react-redux"
import { cat, search } from "../src/redux/slice";
import Chercher from "./rechercher";

export default function Header() {
  const dis=useDispatch();
  const panier=useSelector(r=>r.slide.p);
  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', padding: 16 }}>
      <h2 onClick={()=>{dis(search(""));dis(cat(""));}} style={{ cursor: "pointer" }}>Boutique</h2>
      <nav>
        <button onClick={()=>(dis(cat("Femme")))}>Femme</button>
        <button onClick={()=>(dis(cat("Homme")))}>Homme</button>
        <button onClick={()=>(dis(cat("Enfant")))}>Enfant</button>

      </nav>
    <Chercher/>

      <span>Panier({panier})</span>
    </header>
  )
}

