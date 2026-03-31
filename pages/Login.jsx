import Login1 from "../components/Login1/Login1.jsx";
import Header from "../components/Header/Header.jsx";
import Footer from "../components/Footer/Footer.jsx";
import Alerta from "../components/Alerta/Alerta";
import {useState} from "react";

export default function Login(){
    const [login, setLogin] = useState(false)

    return (
        <div>

            <Login1 login={login} setLogin={setLogin} />
            {login === true && (
                <Alerta texto={"LOGIN REALIZADO COM SUCESSO"}/>
            )}

        </div>

    )
}
