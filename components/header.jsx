import { useDispatch, useSelector } from "react-redux"
import { cat, search } from "../src/redux/slice";
import Chercher from "./rechercher";
import { ShoppingCart } from "lucide-react";


export default function Header() {
  const dis=useDispatch();
  const panier=useSelector(r=>r.slide.panier)?.length?? 0;
  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', padding: 16 }}>
      <h2 onClick={()=>{dis(search(""));dis(cat(""));}} style={{ cursor: "pointer" }}>Boutique</h2>
      <nav>
        <button onClick={()=>(dis(cat("Femme")))}>Femme</button>
        <button onClick={()=>(dis(cat("Homme")))}>Homme</button>
        <button onClick={()=>(dis(cat("Enfant")))}>Enfant</button>

      </nav>
    <Chercher/>

      <span><ShoppingCart size={24} color="teal" />({panier})</span>
    </header>
  )
}

