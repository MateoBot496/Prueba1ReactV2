import { useTareasStore } from "../store/tareasStore";

export default function TareaComponent({tarea}){
    const {
        cambiarTarea,
        eliminarTarea
    } = useTareasStore()

   return(

          <div className='tareaCard' key={tarea.id}>
            <p>Tarea id: {tarea.id}</p> 
            <p>Titulo: {tarea.titulo}</p>
            <p>Prioridad: {tarea.prioridad}</p>
            <p> {tarea.hecha? ("Hecha") : ("No hecha") }</p>
            <button onClick={() => cambiarTarea(tarea.id)}>Cambiar estado</button>
            <button onClick={() => eliminarTarea(tarea.id)}>Eliminar</button>
            
          
          </div>
    );
}