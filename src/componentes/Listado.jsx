import { useState } from "react";

function Tarjeta({ id,nombre, prioridad, categoria, estado, cambiarEstado, eliminar}){

    return(
        <div className={`Tarjeta ${prioridad}`}>
            <button className="eliminarTarjeta" onClick={() => eliminar()}>x</button>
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
    return(
    <div className='Panel Panel-listado' style={{backgroundColor:"#cdd7e1"}}>
    
    <div className="Listado"> 
        {tareas.map((tarea, index)=>
            <Tarjeta
            id={tarea.id}
            key={tarea.id}
            eliminar={()=> eliminarTarjeta(tarea.id)}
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