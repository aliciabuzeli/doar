import css from "./Alerta.module.css"

export default function Alerta({texto}) {
    return (
        <>
            <div className={css.fundoOpaco}></div>

            <div className={css.modalContainer}>
                <div className={css.modal}>
                    <h1 className={css.textoModal}> {texto} </h1>
                    <img className={css.fotosucesso} src={"/Icone-Sucesso.png"} alt="Ícone de Sucesso" />
                </div>
            </div>

        </>
    )
}