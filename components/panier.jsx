import { useDispatch, useSelector } from "react-redux";

import Totale from "./tot";
import { decrementer, incrementer } from "../src/redux/slice";
export default function Panier(){
   const panier=useSelector(e=>e.slide.panier);
   const y=panier.reduce((som,x)=>som+Number(x.price)*x.quantite,0);
       const dis=useDispatch();
   
   return (<>
   <table>
      <tr>
         <td>Product</td>
         <td>Price</td>
         <td>Quantity</td>
         <td>Total</td>
      </tr>
      {panier.map(e=><tr><td><img src={e.image} alt="erreur" width={50}/></td><td>    <p>{e.price}</p>
</td><td><div><button onClick={()=>dis(incrementer(e.id))}>+</button>
<p>quantiter:{e.quantite}</p>
<button onClick={()=>dis(decrementer(e.id))}>-</button></div></td><td>{e.price*e.quantite}</td></tr>)}
   </table>
   
   <Totale t={y}/>
   </>)
    
}