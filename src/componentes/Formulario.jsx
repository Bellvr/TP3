import { useState } from "react";
import useTarea from '../hooks/useTarea'
import { useLocation } from "wouter";


export default function Formulario({guardarTarea}){
    //si agrego un elemento html, tengo que crear una variable mas para guardar el valor.
   const [datos, setDato, limpiar] = useTarea();
   const [location, setLocation] = useLocation();

    const mostrarValores = (e) => {
         e.preventDefault();    
        if (datos.nombre!= "" && datos.prioridad!= "" && datos.categoria!= ""){
        //todos los elementos que van a contruir a persona.
        console.log(datos);
        //envia a app la persona
        guardarTarea(datos);
        setLocation("/listado");
       limpiar(); //limpia los inputs al hacer click
        }else{
            alert("ingrese datos en los inputs vacios")
            
        } 
    }
    //es la parte que ek usuario va a poder ver y al ser jsx es una mezcla de html con funciones
    return(
        
        <div className='Panel-form Panel'style={{backgroundColor:"#cdd7e1"}}>
            <p>Nueva Tarea-</p>
            <form className="formulario">
        <input type="text" placeholder="Nombre de la tarea" value={datos.nombre} onChange={(e)=> setDato('nombre', e.target.value)}/>
        <select name="Prioridad" id="select" onChange={(e)=> setDato('prioridad', e.target.value)} value={datos.prioridad}>
            <option value='' disabled>Prioridad</option>
            <option value='alta'>Alta</option>
            <option value='media'>Media</option>
             <option value='baja'>Baja</option>
        </select>
        <select name="Categoria" id="select" onChange={(e)=> setDato('categoria', e.target.value)} value={datos.categoria}>
            <option value='' disabled >Categoria</option>
            <option value='colegio'>Colegio</option>
            <option value='instituto'>Instituto</option>
            <option value='hogar'>Hogar</option>
        </select>
        <button type="submit" onClick={(e)=>mostrarValores(e)}> Guardar</button>
     </form>
    </div>
    );
}