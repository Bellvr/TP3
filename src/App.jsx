import { useState } from 'react'
import './App.css'

import Formulario from './componentes/Formulario'
import Listado from './componentes/Listado'

function App() {
  const [id, setId] = useState(0)
 const [tareas, setTareas] = useState([]);

 const guardarTarea = (tarea) =>{
  const tareaNueva = [...tareas];
  tareaNueva.push({...tarea, id});
  console.log(tareaNueva)
  setTareas(tareaNueva);
  setId(id+1)
 }

 const eliminarTarjeta = (tareaId) =>{
  const tareaNueva =[...tareas];
  const pos = tareaNueva.findIndex((tarea)=> tarea.id === tareaId);
  tareaNueva.splice(pos, 1);
  setTareas(tareaNueva);
 }

 const prioridades = {
   alta: 1,
   media: 2,
   baja: 3,
 }
 const tareasOrdenadas = [...tareas].sort((a, b) => {
    return prioridades[a.prioridad] - prioridades[b.prioridad];
  });

  return (
    <>
    <div className='App'>
      <h2>Task-List</h2>
      <div className="arriba">
        <p className="filtrado">filtro</p>
      </div>
      <div className="abajo">
        <Formulario
    guardarTarea = {(tarea) => guardarTarea(tarea)}
    />
    <Listado
    tareas={tareasOrdenadas}
    eliminarTarjeta={(tarea)=> eliminarTarjeta(tarea)}
    />
      </div>
    
    
  </div>
    </>
  )
}

export default App
