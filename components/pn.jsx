import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import { totale } from "../src/redux/slice";


export default function Pn({o}){
       const panier=useSelector(e=>e.slide.panier);
    const item = panier.find(p => p.id === o.id);
    



  
    
    
 
}