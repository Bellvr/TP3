import { Link } from "wouter"
export default function Header(){
    return(
        <div className="header">
            <Link to="/formulario">
            <span className="Boton">Formulario</span>
            </Link>
            <Link to="/listado">
            <span className="Boton">Listado</span>
            </Link>
        </div>
    )
}