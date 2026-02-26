import { useTareasStore } from "../store/tareasStore";
import PersonajeComponent from "./personajeComponent";

export default function PersonajesList(){
    const { personajes } = useTareasStore();

      
    return (
        <div className="personajeDiv">
            {personajes?.map(p => (
                <PersonajeComponent key={p.id} personaje={p} />
            ))}
        </div>
    )
}