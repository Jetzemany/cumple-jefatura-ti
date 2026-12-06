import { useEffect } from 'react'
import { useJuego } from './engine/GameContext.jsx'
import { sfx } from './engine/sonido.js'
import PantallaInicio from './components/PantallaInicio.jsx'
import Menu from './components/Menu.jsx'
import Escritorio from './components/Escritorio.jsx'
import FinJornada from './components/FinJornada.jsx'
import FinActo from './components/FinActo.jsx'
import ConstanciaFinal from './components/ConstanciaFinal.jsx'
import Compendio from './components/Compendio.jsx'
import Legal from './components/Legal.jsx'

const VISTAS = {
  inicio: PantallaInicio,
  menu: Menu,
  escritorio: Escritorio,
  finJornada: FinJornada,
  finActo: FinActo,
  constancia: ConstanciaFinal,
  compendio: Compendio,
  legal: Legal,
}

export default function App() {
  const { estado } = useJuego()

  // El motor de audio vive fuera de React; aquí se mantiene sincronizado.
  useEffect(() => {
    sfx.setSilencio(estado.ui?.silencio ?? false)
  }, [estado.ui?.silencio])

  // Sin decisión de consentimiento no se entra a ninguna otra vista.
  if (!estado.consentimiento) return <PantallaInicio />

  const Vista = VISTAS[estado.vista] ?? Menu
  return <Vista />
}
