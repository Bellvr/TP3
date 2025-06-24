
export default function Filtrado({CategoriaChange, categoriaSeleccionada}){

    return(
    <div className="Panel-filtro">
        <label htmlFor="select">Filtro </label>
         <select name="Prioridad" id="select" onChange={(e)=> CategoriaChange( e.target.value)} value={categoriaSeleccionada}>
            <option value='' disabled>Categorias</option>
            <option value='todo'>Todo</option>
            <option value='colegio'>Colegio</option>
             <option value='instituto'>Instituto</option>
              <option value='hogar'>Hogar</option>
        </select>
    </div>
    );
}