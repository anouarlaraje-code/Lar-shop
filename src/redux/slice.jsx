import {createSlice} from "@reduxjs/toolkit"
import Produits from "../data.jsx"
const Slice=createSlice({
    name:"slice",
    initialState:{
        recherche:"",
        products:Produits,
        filtrer:"",
        panier:[],
        ajouter:0,
        somme:0,
        p:0

    },
    reducers:{
        search:(state,action)=>{
            state.recherche=action.payload;
        },
        cat:(state,action)=>{
            state.filtrer=action.payload;
        },
        pan:(state,action)=>{
            
  const existe = state.panier.find(p => p.id === action.payload.id);
  if (existe)  {
    existe.quantite+=1;
  }else{
    state.panier.push({ ...action.payload, quantite: 1 });
  }
},
        incrementer:(state,action)=>{
            const p=state.panier.find(e=>e.id==action.payload);
            p.quantite+=1;
        },
        decrementer:(state,action)=>{
            const p=state.panier.find(e=>e.id==action.payload);
            if(p.quantite>1){
                p.quantite-=1;
            }else{
                p.quantite=1;
            };
        },
        totale:(state,action)=>{
            state.somme+=action.payload
        },
        ppn:(state)=>{
            state.p=state.ajouter
        }
        
    }


})
export const { search ,cat ,pan, incrementer,decrementer,totale,ppn} = Slice.actions;
export default Slice.reducer;