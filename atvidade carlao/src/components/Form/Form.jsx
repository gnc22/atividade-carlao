import Dropdown from "../Dropdown/Dropdown";
import InputNumber from "../InputNumber/InputNumber";
import InputText from "../InputText/InputText";
import RadioButton from "../RadioButton/RadioButton";
import {useState} from 'react';
import "./Form.css";

export default function Form(props){
    const secoes = ["Computadores", "Acessórios", "Impressoras", "Games", "Gadgets"];
    const marcas = ["HP", "Dell", "Positivo", "Asus", "Carlão Pereira (xing ling)"];
    const condicoes = ["Novo","Usado"]

    const [nome, setNome] = useState("")
    const [preco, setPreco] = useState(0)
    const [secao, setSecao] = useState(secoes[0])
    const [marca, setMarca] = useState(marcas[0])
    const [condicao, setCondicao] = useState(condicoes[0])

    function handleSubmit(e){
        e.preventDefault();
        const produto = {secao, marca, nome, preco, condicao}
        props.setValue((prev) => [...prev, produto]);
    }

    return(
        <form className="form" onSubmit={(e) => handleSubmit(e)}>
            <h1 className="form-titulo"> Dados do produto </h1>
            <Dropdown label="Seção" item={secoes} setValue={setSecao}></Dropdown>
            <Dropdown label="Marca" item={marcas} setValue={setMarca}></Dropdown>
            <InputText label="Nome" setValue={setNome}/>
            <InputNumber label="Preço" setValue={setPreco} value={preco}/>
            <RadioButton itens={condicoes} setValue={setCondicao} value={condicao}/>
            <button className="form-botao"> enviar </button>
        </form>
    )
}