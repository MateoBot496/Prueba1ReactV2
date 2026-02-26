export default function PersonajeComponent({personaje}){

    return(
        <div className="personajeCard"> 
            <p>
            {personaje.id}</p>
            <p>
                {personaje.name}
            </p>
            <p>
            {personaje.age ? personaje.age : "Edad desconocida"}</p>
            <p>
            {personaje.gender}</p>
        </div>
    )
}