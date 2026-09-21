import CredentialUser from "../../componentes/CredentialUser"
import MenuFuncionario from "../MenuFuncionario/MenuFuncionario"

const HomeFuncionario = () => {

    return (
        <div className="container">
            <MenuFuncionario/>
            <CredentialUser title="Home Page Funcionario"/>

            <p>Home Funcionarip</p>
        </div>
    )
}

export default HomeFuncionario