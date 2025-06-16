import { useState } from 'react'
import './App.css'

import Formulario from './componentes/Formulario'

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

  return (
    <>
    <div className='App'>
    <Formulario
    guardarTarea = {(tarea) => guardarTarea(tarea)}
    />
  </div>
    </>
  )
}

export default App
