import { useSelector } from "react-redux";


export default function Totale({t}){
    const totale=useSelector(e=>e.slide.somme);
if (t === 0) return null;
    return (<><p >Totale: {totale} DH</p></>)
}