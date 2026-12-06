import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { reducer } from './reducer.js'
import { estadoInicial } from './estadoInicial.js'
import { guardar, cargar } from './persistencia.js'

const GameContext = createContext(null)

/** Rehidrata desde localStorage sólo si hay consentimiento previo almacenado. */
function inicializar(base) {
  const guardado = cargar()
  if (!guardado) return base
  return { ...guardado, ui: { ...guardado.ui, fichaAbierta: null, dictamenActivo: null } }
}

export function GameProvider({ children }) {
  const [estado, despachar] = useReducer(reducer, estadoInicial, inicializar)

  useEffect(() => {
    guardar(estado)
  }, [estado])

  const valor = useMemo(() => ({ estado, despachar }), [estado])
  return <GameContext.Provider value={valor}>{children}</GameContext.Provider>
}

export function useJuego() {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useJuego debe usarse dentro de <GameProvider>')
  return ctx
}
