import { useState } from "react";
import { search } from "../src/redux/slice";
import { useSelector, useDispatch } from "react-redux";
import { Search, X } from "lucide-react";
function Chercher() {
  const recherche = useSelector((s) => s.slide.recherche);
  const [show,setShow]=useState(false)
  const dis = useDispatch();
  return (
    <>


    {!show?(<button onClick={()=>setShow(!show)}><Search size={23} /></button>):(
      <div>
      <input
        type="text"
        value={recherche}
        onChange={(e) => dis(search(e.target.value))}
        placeholder="Search"
      />
          <button onClick={()=>setShow(!show)} >
          <X size={21}/>
    </button>
    </div>
    )}
    </>
  );
}

export default Chercher;
