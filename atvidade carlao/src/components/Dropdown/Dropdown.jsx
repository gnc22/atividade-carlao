import "./Dropdown.css";

export default function Dropdown(props) {
    return (
        <div className="dropdown">
            <label className="dropdown-label">{props.label}</label>
            <select className="dropdown-select" onChange={(e) => props.setValue(e.target.value)}>
                {props.item.map(item => <option key={item}>{item}</option>)}
            </select>
        </div>
    );
}
