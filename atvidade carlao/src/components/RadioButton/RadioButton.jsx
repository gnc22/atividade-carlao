import "./RadioButton.css";

export default function RadioButton(props){
    return(
        <div className="radio-group">
            {props.itens.map((item) => {
                return <div className="radio-opcao" key={item}> 
                    <label className="radio-label">{item}</label>
                    <input className="radio-input" type="radio" name={props.itens} value={item} checked={props.value === item} onChange={(e) => props.setValue(e.target.value)}/>
                </div>
            })}
        </div>
    )
}
