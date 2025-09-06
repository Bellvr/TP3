import { useState } from "react";

function Tarjeta({ id,nombre, prioridad, categoria, estado, cambiarEstado, eliminar}){

    return(
        <div className={`Tarjeta ${prioridad}`}>
            <button className="eliminarTarjeta" onClick={()=>eliminar()}>x</button>
            <h2>{nombre}</h2>
            <span>prioridad: {prioridad}</span>
            <span>categoria: {categoria}</span>
            <span>
                <p>Estado:</p>
                 <select name="Prioridad" id="select" onChange={(e)=> cambiarEstado(id, e.target.value)} value={estado}>
                    <option value='' disabled>Estado</option>
                    <option value='pendiente'>Pendiente</option>
                    <option value='proceso'>Proceso</option>
                    <option value='finalizados'>Finalizado</option>
                 </select>
            </span>
        </div>
    )
}
export default function Listado({tareas, eliminarTarjeta, cambiarEstado}){
    //funcion q agregue a la tarea el nuevo estado
    return(
       //agregar un fragment para mostrar filtrado por separado 
    <div className=' Panel-listado' style={{backgroundColor:"#cdd7e1"}}>
    
    <div className="Listado"> 
        {tareas.map((tarea, index)=>
            <Tarjeta
            key={tarea._id}
            id={tarea._id}
            eliminar={()=>eliminarTarjeta(tarea._id)}
            nombre={tarea.nombre}
            prioridad={tarea.prioridad}
            categoria={tarea.categoria}
            estado ={tarea.estado}
           cambiarEstado={cambiarEstado}
            />
        )}
     
    </div>
   
    </div>
    );
}