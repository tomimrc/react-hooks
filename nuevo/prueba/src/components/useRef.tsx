import { useRef as useReactRef } from 'react'

// Hook para conservar un valor mutable entre renders sin volver a dibujar el componente.
//
// Cuándo usarlo:
// - Cuando querés guardar una referencia a un nodo del DOM.
// - Cuando necesitás almacenar un valor que cambia, pero que no debería provocar un rerender.
// - Cuando querés mantener un timer id, un contador interno o el valor previo de algo.
//
// Cómo funciona:
// - useRef devuelve un objeto con una propiedad current.
// - Ese objeto se mantiene estable entre renders.
// - Podés leer y modificar current sin tocar el ciclo de renderizado.
//
// Qué te aporta:
// - Persistencia simple de valores internos.
// - Acceso directo a elementos de la interfaz cuando se lo pasás como ref a un componente o a un elemento HTML.
export function useRef<TipoReferencia>(valorInicial: TipoReferencia) {
	return useReactRef(valorInicial)
}
