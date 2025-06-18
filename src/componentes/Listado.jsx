function Tarjeta({key, nombre, prioridad, categoria, eliminar}){
    return(
        <div className={`Tarjeta ${prioridad}`}>
            <span className="eliminarTarjeta" onClick={() => eliminar()}>x</span>
            <h2>{nombre}</h2>
            <span>prioridad: {prioridad}</span>
            <span>categoria: {categoria}</span>
            <span>
                <p>Estado:</p>
                <label htmlFor="pendiente">Pendiente</label>
                <input type="radio" id="pendiente" name={`estado-${key}`} value="pendiente"/>
                <label htmlFor="proceso">Proceso</label>
                <input type="radio" id="proceso" name={`estado-${key}`} value="proceso"/>
                <label htmlFor="finalizado">Finalizado</label>
                <input type="radio" id="finalizado" name={`estado-${key}`} value="finalizado"/>
            </span>
        </div>
    )
}
export default function Listado({tareas, eliminarTarjeta}){
    return(
    <div className='Panel' style={{backgroundColor:"grey"}}>
    <h3>Tareas</h3>
    
    <div className="Listado"> 
        {tareas.map((tarea, index)=>
            <Tarjeta
            key={tarea.id}
            eliminar={()=> eliminarTarjeta(tarea.id)}
            nombre={tarea.nombre}
            prioridad={tarea.prioridad}
            categoria={tarea.categoria}
            />
        )}
     
    </div>
   
    </div>
    );
}