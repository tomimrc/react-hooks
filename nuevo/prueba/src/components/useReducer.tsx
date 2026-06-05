import { useReducer as useReactReducer, type Dispatch, type Reducer } from 'react'

// Hook para manejar estados con reglas más complejas que useState.
//
// Cuándo usarlo:
// - Cuando el estado cambia por distintas acciones bien definidas.
// - Cuando la lógica de actualización empieza a crecer y ya no conviene tener varios setState sueltos.
// - Cuando querés separar claramente qué pasó de cómo cambia el estado.
//
// Cómo funciona:
// - Recibe un reducer, que es una función pura.
// - El reducer toma el estado actual y una acción.
// - Devuelve un nuevo estado.
// - React se encarga de ejecutar esa función cada vez que despachás una acción.
//
// Qué te aporta:
// - Más orden cuando hay múltiples transiciones de estado.
// - Mejor legibilidad para flujos como formularios complejos, carritos o máquinas de estado simples.
export function useReducer<TipoEstado, TipoAccion>(
	reductor: Reducer<TipoEstado, TipoAccion>,
	estadoInicial: TipoEstado,
): [TipoEstado, Dispatch<TipoAccion>] {
	return useReactReducer(reductor, estadoInicial)
}
