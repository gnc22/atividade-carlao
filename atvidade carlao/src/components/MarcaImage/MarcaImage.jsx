import "./MarcaImage.css";

export default function MarcaImage(props){
    const nome = props.name.toLowerCase().replace(" ", "");
    const ehCarlao = props.name == "Carlão Pereira (xing ling)"

    return(
        <div className={ehCarlao ? "marca-image marca-image--foto" : "marca-image"}>
            {ehCarlao ? 
                <img className="marca-image-img" src={`/marcasImages/xingling.png`}/> 
                :
                <img className="marca-image-img" src={`/marcasImages/${nome}.png`}/> 
            }
        </div>
    )
}
