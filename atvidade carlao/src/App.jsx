import InputNumber from "./components/InputNumber/InputNumber";
import InputText from "./components/InputText/InputText";
import {useState} from "react";
import RadioButton from "./components/RadioButton/RadioButton";
import Form from "./components/Form/Form";
import DisplayList from "./components/DisplayList/DisplayList";
import Dropdown from "./components/Dropdown/Dropdown.jsx"

export default function App(){
  const [produtos, setProdutos] = useState([]);
  const secoes = ["Computadores", "Acessórios", "Impressoras", "Games", "Gadgets"];
  
  return(
    <div>
      <Form value={produtos} setValue={setProdutos}/>
      <DisplayList list={produtos} sectionsFilter={secoes}/>
    </div>
  )
}