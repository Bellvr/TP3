import { useState, useEffect } from 'react'; 
import './App.css';
import axios from 'axios';

import Formulario from './componentes/Formulario';
import Listado from './componentes/Listado';
import Filtrado from './componentes/Filtrado';

import {Router, Switch, Route, Redirect} from 'wouter'; 
import Header from './componentes/comun/Header';

function App() {
 
  const [tareas, setTareas] = useState([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("todo");
  const [tareasFiltradas, setTareasFiltradas] = useState([]);

  
  const prioridades = {
    alta: 1,
    media: 2,
    baja: 3,
  };

   const obtenerTareas = ()=>{
        const url = "https://api-tareas.ctpoba.edu.ar/v1/tareas/";
        const config = {
         headers:{authorization:"94770994"}
    }
        axios.get(url, config)
        .then((resp)=>{
            setTareas(resp.data.tareas);
            console.log(resp.data.tareas)
        })
        .catch((error)=>{
            console.error(error);
        })
    }
    useEffect(()=>{
        obtenerTareas();
    },[])

  //esto iria en listado
  //se ejecutará cada vez que 'tareas' o 'categoriaSeleccionada' cambien.
  useEffect(() => {
  console.log('Filtrando tareas...');
  const tareasFiltrada = tareas
    .filter(tarea => categoriaSeleccionada === 'todo' || tarea.categoria === categoriaSeleccionada)
    .sort((a, b) => prioridades[a.prioridad] - prioridades[b.prioridad]);

  setTareasFiltradas(tareasFiltrada);
}, [tareas, categoriaSeleccionada]);



   const guardarTarea = (datos)=>{
        const url = "https://api-tareas.ctpoba.edu.ar/v1/tareas/";
        const config ={
            headers:{authorization:"94770994"}
        }
        axios.post(url, datos, config)
         .then((resp)=>{
            console.log(resp.data)
            obtenerTareas()
            setCategoriaSeleccionada("todo");
        })
        .catch((error)=>{
            console.error(error);
        })
    }
  
const eliminarTarjeta = (tareaId)=>{
    const url = `https://api-tareas.ctpoba.edu.ar/v1/tareas/${tareaId}`;
    const config = {
         headers:{authorization:"94770994"}
    }
        axios.delete(url, config)
        .then((resp)=>{
            console.log(resp.data);
            console.log('se elimino, creo')
            obtenerTareas();
        })
        .catch((error)=>{
            console.error(error);
        })
    }
    
     const cambiarEstado = (tareaId, nuevoEstado)=>{
      console.log("Cambio estado:", tareaId, nuevoEstado);
      const tareaAActualizar = tareas.find(t => t._id === tareaId);
    if (!tareaAActualizar) {
      console.error("Tarea no encontrada para actualizar.");
      return;
    }
        const tareaUpdate = {
      ...tareaAActualizar,
      estado: nuevoEstado,
    };
    

        const url = `https://api-tareas.ctpoba.edu.ar/v1/tareas/${tareaId}`;
        const config ={
            headers:{authorization:"94770994"}
        }
        console.log(tareaUpdate)
        axios.put(url, tareaUpdate, config)
         .then((resp)=>{
            console.log(resp.data)
            obtenerTareas()
        })
        .catch((error)=>{
            console.error(error);
        })
    }

    

  const CategoriaChange = (categoria) => {
    console.log('Cambiando categoría seleccionada a:', categoria);
    setCategoriaSeleccionada(categoria); // Esto activará el useEffect
  };

  return (
    <>
      <div className='App'>
        
      <Router>
        <Header/>
        <Switch>
          <Route path="/formulario">
           <Formulario
             guardarTarea = {(datos) => guardarTarea(datos)}
            />
          </Route>
          <Route path='/listado'>
         <Filtrado  
                CategoriaChange = {(categoria) => CategoriaChange(categoria)}
                categoriaSeleccionada={categoriaSeleccionada}
              />
          <Listado
                tareas={tareasFiltradas} 
                eliminarTarjeta={eliminarTarjeta}
                cambiarEstado={cambiarEstado}
              />
          </Route>
          <Route>
            <Redirect to='/listado'/>
          </Route>
        </Switch>
      </Router>
     
      </div>
    </>
  );
}

export default App;
