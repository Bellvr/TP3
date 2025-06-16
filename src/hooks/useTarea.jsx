import { useState } from "react";

export default function useTarea(){

     const [nombre, setNombre]=useState("");
    const [prioridad, setPrioridad]=useState("");
    const [categoria, setCategoria]=useState("");

    const setDato = (campo, valor)=>{
        switch(campo){
            case "nombre":
            setNombre(valor);
            break
            case "prioridad":
            setPrioridad(valor);
            break
            case "categoria":
            setCategoria(valor);
            break
        default:
            break;
        }
    }
    //se encarga de resetear los valores
    const limpiar = ()=>{
       setNombre('');
       setPrioridad('');
       setCategoria('');
    }
    return[{nombre, prioridad, categoria}, setDato, limpiar]

}

