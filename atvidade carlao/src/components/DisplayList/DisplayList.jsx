import MarcaImage from "../MarcaImage/MarcaImage";
import "./DisplayList.css";

export default function DisplayList(props){
    return(
        <div className="display-list">
            {props.sectionsFilter.map((filtro) => {
                let filteredList = props.list.filter((element) => element.secao==filtro);
                
                if(filteredList.length == 0){
                    return null;
                }
                
                return(
                    <div className="display-list-secao" key={filtro}>
                        <h1 className="display-list-titulo">{filtro}</h1>
                        {filteredList.map((item, index) => {
                            return <div className="produto-card" key={index}>
                                <MarcaImage name={item.marca}/>
                                <span className="produto-nome"> {item.nome}</span>
                                <span className="produto-preco"> R$ {item.preco}</span>
                                <span className="produto-condicao"> {item.condicao}</span>
                                <hr className="produto-divisor"></hr>
                            </div>
                        })}
                        <br className="display-list-quebra"></br>
                    </div>
                )
            })}
        </div>
    )
}   
