import { create } from "zustand";
import { persist } from "zustand/middleware";

const tareasIniciales = [
  { id: 0, titulo: "Tarea0", prioridad: "Alta", hecha: false },
  { id: 1, titulo: "Tarea1", prioridad: "Alta", hecha: true },
  { id: 2, titulo: "Tarea2", prioridad: "Media", hecha: false },
  { id: 3, titulo: "Tarea3", prioridad: "Baja", hecha: true },
  { id: 4, titulo: "Tarea4", prioridad: "Baja", hecha: false },
];

export const useTareasStore = create(
  persist(
    (set, get) => ({
      personajes: [],
      tareas: tareasIniciales,
      filtro: "",
      filtroPrio: "",
      filtroHecho: "none",
        tareasFiltradas: tareasIniciales,
    
    setPersonajes: (valor) =>
        set({personajes: valor})
    ,

    setFiltro: (valor) => {
        set({ filtro: valor });
        get().actualizarFiltradas();
        },

    setFiltroPrio: (valor) => {
        set({ filtroPrio: valor });
        get().actualizarFiltradas();
        },

    setFiltroHecho: (valor) => {
        set({ filtroHecho: valor });
        get().actualizarFiltradas();
        },

      agregarTarea: (titulo, prioridad) =>
        set((state) => {
          const newId =
            state.tareas.length > 0
              ? state.tareas[state.tareas.length - 1].id + 1
              : 0;

          const nuevaTarea = {
            id: newId,
            titulo,
            prioridad,
            hecha: false,
          };
          
          const { filtro, filtroHecho, filtroPrio} = get();
            let tareasAux = [...state.tareas, nuevaTarea];
            let filtradas;

            if ( filtroHecho != "none"){
                filtradas = tareasAux.filter( t => 
                    t.titulo.includes(filtro) && t.prioridad.includes(filtroPrio) && t.hecha == filtroHecho
                )
            } else{
                filtradas = tareasAux.filter( t => 
                    t.titulo.includes(filtro) && t.prioridad.includes(filtroPrio)
                )
            }

          set( { tareasFiltradas: filtradas})

          return { tareas: [...state.tareas, nuevaTarea] };
          
        }),

      cambiarTarea: (id) =>{
        set((state) => ({
          tareas: state.tareas.map((t) =>
            t.id === id ? { ...t, hecha: !t.hecha } : t
          ),
          
        }));
        
        get().actualizarFiltradas();
      }
        
        
    ,

      eliminarTarea: (id) =>
       { set((state) => ({
          tareas: state.tareas.filter((t) => t.id !== id),
        }));
        get().actualizarFiltradas();
    },

        actualizarFiltradas: () => {
            const {tareas, filtro, filtroHecho, filtroPrio} = get();
            let filtradas;

            if ( filtroHecho != "none"){
                filtradas = tareas.filter( t => 
                    t.titulo.includes(filtro) && t.prioridad.includes(filtroPrio) && t.hecha == filtroHecho
                )
            } else{
                filtradas = tareas.filter( t => 
                    t.titulo.includes(filtro) && t.prioridad.includes(filtroPrio)
                )
            }

            set( { tareasFiltradas: filtradas})
        }
    }),
    {
      name: "tareas-storage",
    }
  )
);