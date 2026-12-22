import { useSelector } from "react-redux"
import Article from "./article";
export default function Prod(){
    const list=useSelector(e=>e.slide.products);
   const categorie=useSelector(e=>e.slide.filtrer);
   
  const produits = categorie !== ""
    ? list.filter(p => p.cat === categorie)
    : list;
    const rech=useSelector(s=>s.slide.recherche);
    
    return (<> 
    
            {produits.filter(e=>e.name.toLowerCase().includes(rech.toLowerCase())).map(e=><Article objet={e}/>)}

    </>)
}