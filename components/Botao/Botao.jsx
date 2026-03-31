import {Link} from "react-router-dom";
import css from "./Botao.module.css";

export default function Botao({ pagina, texto, cor = "amarelo", onClick }) {
    return (
        <Link to={pagina}>
            <button className={css[cor]} onClick={onClick}>{texto}</button>
        </Link>
    )
}
