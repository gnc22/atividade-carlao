import "./InputNumber.css";

export default function InputNumber(props){
    return(
        <div className="input-number">
            <label className="input-number-label"> {props.label} 
            <input className="input-number-campo" type="number" value={props.value} onChange={(e) => props.setValue(e.target.value)}/>
            </label>
        </div>
    )
}
