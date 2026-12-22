import { useDispatch, useSelector } from "react-redux";
import { Trash2 } from "lucide-react";
import Totale from "./tot";
import { decrementer, incrementer, supprimer } from "../src/redux/slice";
export default function Panier(){
   const panier=useSelector(e=>e.slide.panier);
   const y=panier.reduce((som,x)=>som+Number(x.price)*x.quantite,0);
       const dis=useDispatch();
   
   return (<>
   {panier.length>0 &&(
   <table>
      <tr>
         <th>Product</th>
         <th>Price</th>
         <th>Quantity</th>
         <th>Delete</th>
         <th>Total</th>
      </tr>
       {panier.map(e=><tr key={e.id}><td><img src={e.image} alt="erreur" width={50}/></td><td>    <p>{e.price}</p>
</td><td><div><button onClick={()=>dis(incrementer(e.id))}>+</button>
<p>quantiter:{e.quantite}</p>
<button onClick={()=>dis(decrementer(e.id))}>-</button></div></td><td><button onClick={()=>dis(supprimer(e.id))}><Trash2 size={20} color="red" /></button></td><td>{e.price*e.quantite}</td></tr>)}
   </table>)}
   
   <Totale t={y}/>
   </>)
    
}