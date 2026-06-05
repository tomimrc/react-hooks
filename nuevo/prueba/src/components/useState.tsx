import { useState as useReactState } from 'react'

// Hook para guardar un estado local de forma simple.
//
// Cuándo usarlo:
// - Cuando un componente necesita recordar un valor entre renders.
// - Cuando ese valor debe actualizar la vista en cuanto cambia.
// - Cuando la lógica es simple y no hace falta un reducer.
//
// Cómo funciona:
// - Recibe un valor inicial.
// - Devuelve un par: el valor actual y una función para actualizarlo.
// - Cada vez que llamás al setter, React vuelve a renderizar con el nuevo valor.
//
// Qué te aporta:
// - Es el mecanismo más directo de estado en React.
// - Sirve para contadores, formularios, toggles, flags y valores temporales.
export function useState<TipoEstado>(valorInicial: TipoEstado) {
	return useReactState(valorInicial)
}