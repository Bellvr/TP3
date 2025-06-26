import { useState, useEffect } from 'react'; 
import './App.css';

import Formulario from './componentes/Formulario';
import Listado from './componentes/Listado';
import Filtrado from './componentes/Filtrado';

function App() {
  const [id, setId] = useState(0);
  const [tareas, setTareas] = useState([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("todo");
  const [tareasFiltradas, setTareasFiltradas] = useState([]);

  
  const prioridades = {
    alta: 1,
    media: 2,
    baja: 3,
  };

  //se ejecutará cada vez que 'tareas' o 'categoriaSeleccionada' cambien.
  useEffect(() => {
  console.log('Filtrando tareas...');
  const tareasFiltrada = tareas
    .filter(tarea => categoriaSeleccionada === 'todo' || tarea.categoria === categoriaSeleccionada)
    .sort((a, b) => prioridades[a.prioridad] - prioridades[b.prioridad]);

  setTareasFiltradas(tareasFiltrada);
}, [tareas, categoriaSeleccionada]);

  const guardarTarea = (tarea) => {
    const tareaNueva = [...tareas];
    tareaNueva.push({ ...tarea, id, estado: "pendiente" });
    console.log("Tarea nueva:", tareaNueva);
    setTareas(tareaNueva); // Esto activará el useEffect
    setId(id + 1);
    setCategoriaSeleccionada("todo");
    
   
  };
 
  const eliminarTarjeta = (tareaId) => {
    const tareaNueva = [...tareas]; //se hace una copia del array sin vincularlos
    const posicion = tareaNueva.findIndex((tarea)=> tarea.id === tareaId); //buscamos la posicion con el id
    tareaNueva.splice(posicion, 1); //se elimina
    setTareas(tareaNueva);//actualiza el array 
  }

  const cambiarEstado = (idTarea, nuevoEstado) => {
    console.log("Cambio estado:", idTarea, nuevoEstado);
    //cuando se ejecute el onchange, se le modificara el estado y luego actualizara el array tareas
    const tareasActualizadas = tareas.map((tarea) =>
      tarea.id === idTarea ? { ...tarea, estado: nuevoEstado } : tarea 
    );
    setTareas(tareasActualizadas); // Esto activará el useEffect
  };

  const CategoriaChange = (categoria) => {
    console.log('Cambiando categoría seleccionada a:', categoria);
    setCategoriaSeleccionada(categoria); // Esto activará el useEffect
  };

  return (
    <>
      <div className='App'>
        <h1>Task-List</h1>
        <div className='contenedor'>
          <div className='panel'>
            <Formulario
             guardarTarea = {(tarea) => guardarTarea(tarea)}
            />
          </div>
          <div className='panel'>
            <div className="arriba">
              <Filtrado  
                CategoriaChange = {(categoria) => CategoriaChange(categoria)}
                categoriaSeleccionada={categoriaSeleccionada}
              />
            </div>
            <div className="abajo">
              <Listado
                tareas={tareasFiltradas} 
                eliminarTarjeta={eliminarTarjeta}
                cambiarEstado={cambiarEstado}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
