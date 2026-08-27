import "./InputText.css";

export default function InputText(props){
    return(
        <div className="input-text">
            <label className="input-text-label"> {props.label}  
                <input className="input-text-campo" required type="text" onChange={(e) => props.setValue(e.target.value)}/>
            </label>
        </div>
    )
}
