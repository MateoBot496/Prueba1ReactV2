import { useTareasStore } from "../store/tareasStore";
import TareaComponent from "./tareaComponent";

export default function TareaList(){
    const { tareasFiltradas } = useTareasStore();

    
      
    return (
    <div className="tareaList">
        {
            tareasFiltradas.map(tarea =>  
                    <TareaComponent key={tarea.id} tarea={tarea}/>
            )
        }
    </div>
    )
}