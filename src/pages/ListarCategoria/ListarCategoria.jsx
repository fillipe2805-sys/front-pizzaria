import MenuFuncionario from "../MenuFuncionario/MenuFuncionario"
import CredentialUser from "../../componentes/CredentialUser"

const ListarCategoria = () => {

    return (

        <div className = "container">

            <MenuFuncionario/>
            <CredentialUser title="Listar de Categorias"/>

            <p>Listar Categorias de Produtos</p>
            
        </div>
    )
}

export default ListarCategoria