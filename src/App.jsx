import {  useEffect,  useState } from 'react'
import { useTareasStore } from './store/tareasStore'
import './App.css'
import TareaList from './components/tareaList'
import useGetData from './hooks/useGetData'
import PersonajesList from './components/personajesList'

function App() {
  //VARIABLES
  const {setPersonajes,
    filtro,
    filtroPrio,
    filtroHecho,
    setFiltro,
    setFiltroHecho,
    setFiltroPrio,
    agregarTarea} = useTareasStore()

  //FORM AñADIR TAREA
  const [titulo, setTitulo] = useState("")
  const [prioridad, setPrioridad] = useState("")
  const { data } = useGetData();
  
  useEffect(() => {
    if (data?.results) setPersonajes(data.results);
  }, [data, setPersonajes]);


  return (
    <div className='main'>
      <form action="" className='formulario'>
        Formulario de tareas
        <input type="text" placeholder='titulo' value={titulo} onChange={(e) => setTitulo(e.target.value)}/>
        <input type="text" 
        placeholder='Prioridad: alta|media|baja' 
        value={prioridad}
        onChange={(e) => setPrioridad(e.target.value)} />
        
      </form>
      <button onClick={() => agregarTarea(titulo, prioridad)}>Añadir tarea</button>

      
      <input type="text" placeholder='Filtro por titulo' value={filtro} onChange={(e)=>setFiltro(e.target.value)}/>
      <input type="text" placeholder='Filtro por prioridad (Alta...)' value={filtroPrio} onChange={(e)=>setFiltroPrio(e.target.value)}/>
      <select onChange={(e) => setFiltroHecho(e.target.value)} value={filtroHecho}>
        <option value="none"> Sin filtro </option>
        <option value="0"> No hechas </option>
        <option value="1"> Hechas </option>
      </select>
      <TareaList />
      <PersonajesList />
       
      
    </div>
  )
}

export default App
